import type { Node, Parent, Element, Text } from "hast"

export type WalkingLink = { label: string; url: string }
const children = (node: Node): Node[] =>
  "children" in node && Array.isArray(node.children) ? (node as Parent).children : []
const isElement = (node: Node): node is Element => node.type === "element"
const text = (node: Node, skipAnchor = false): string =>
  node.type === "text" ? (node as Text).value :
    skipAnchor && isElement(node) && node.tagName === "a" ? "" :
    children(node).map((child) => text(child, skipAnchor)).join("")

function isCoordinate(value: string | null): boolean {
  if (!value || !/^-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?$/.test(value)) return false
  const [lat, lon] = value.split(",").map(Number)
  return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180
}

export function isReviewedWalkingUrl(href: string): boolean {
  if (!href.startsWith("https://www.google.com/maps/dir/?")) return false
  try {
    const url = new URL(href)
    if (url.protocol !== "https:" || url.host !== "www.google.com" ||
        url.pathname !== "/maps/dir/" || url.username || url.password || url.hash) return false
    const p = url.searchParams
    const allowed = new Set(["api", "origin", "destination", "travelmode", "waypoints"])
    if ([...p.keys()].some((key) => !allowed.has(key) || p.getAll(key).length !== 1)) return false
    if (p.get("api") !== "1" || p.get("travelmode") !== "walking" ||
        !isCoordinate(p.get("origin")) || !isCoordinate(p.get("destination"))) return false
    if (p.has("waypoints")) {
      const waypoints = p.get("waypoints")!.split("|")
      if (waypoints.length > 3 || !waypoints.every(isCoordinate)) return false
    }
    return true
  } catch {
    return false
  }
}

// Only links deliberately authored in the navigation section are eligible.
// Copy the exact href, including reviewed waypoints; never generate a route across a gap.
// The content review/release gate, not URL syntax, establishes whether a link is appropriate.
export function reviewedWalkingLinks(tree: Node): WalkingLink[] {
  const links: WalkingLink[] = []
  const seen = new Set<string>()
  let inNavigation = false
  const collect = (node: Node) => {
    if (isElement(node) && node.tagName === "a") {
      const href = node.properties?.href
      const label = text(node).trim()
      if (typeof href === "string" && label && !seen.has(href) && isReviewedWalkingUrl(href)) {
        seen.add(href)
        links.push({ label, url: href })
      }
    } else {
      children(node).forEach(collect)
    }
  }
  for (const node of children(tree)) {
    if (isElement(node) && (node.tagName === "h1" || node.tagName === "h2")) {
      inNavigation = node.tagName === "h2" && text(node, true).trim() === "תוואי וניווט"
    } else if (inNavigation) {
      collect(node)
    }
  }
  return links
}


// A location is a coordinate search only, not a walking directions request.
export function googleStopLocationUrl(lat: unknown, lon: unknown): string | undefined {
  if (typeof lat !== "number" || typeof lon !== "number" ||
      !Number.isFinite(lat) || !Number.isFinite(lon) ||
      Math.abs(lat) > 90 || Math.abs(lon) > 180) return undefined
  const params = new URLSearchParams({ api: "1", query: `${lat},${lon}` })
  return `https://www.google.com/maps/search/?${params}`
}

// Missing, false or malformed verification never enables automatic walking.
export function canUseAutomaticWalking(verified: unknown, hasAdvisory: boolean, hasNotice: boolean): boolean {
  const verifiedDate = typeof verified === "string" && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(verified)
    && !Number.isNaN(Date.parse(verified)) && new Date(verified).toISOString().slice(0, 10) === verified
  return (verified === true || verifiedDate) && !hasAdvisory && !hasNotice
}
