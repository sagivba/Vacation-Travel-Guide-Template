import { renderRouteMap } from "./routeMap"

document.addEventListener("nav", () => {
  document.querySelectorAll<HTMLElement>("[data-route-map]").forEach(renderRouteMap)
})
