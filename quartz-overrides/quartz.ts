import { Explorer } from "@quartz-community/explorer/components"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { FilePath, slugifyFilePath } from "./quartz/util/path"
import PrimaryNavigation from "./quartz/components/PrimaryNavigation"
import RouteMap from "./quartz/components/RouteMap"
import VisitStatus from "./quartz/components/VisitStatus"
import { SuppressDuplicateTitle } from "./quartz/plugins/transformers/suppressDuplicateTitle"
import siteConfig from "./site.config.json"

const config = await loadQuartzConfig({
  pageTitle: siteConfig.siteTitle,
  baseUrl: process.env.QUARTZ_BASE_URL ?? siteConfig.baseUrl,
})
config.plugins.transformers.splice(1, 0, SuppressDuplicateTitle())

const baseLayout = await loadQuartzLayout()
const beforeBody = baseLayout.defaults.beforeBody ?? []
const [breadcrumbs, articleTitle, ...articleMetadata] = beforeBody

// Quartz serializes this callback for use in the browser, where imports are unavailable.
const hiddenSlugs = ["tags", ...siteConfig.hiddenTopLevel.map((path) =>
  slugifyFilePath(path as FilePath, true)
)]
const explorer = Explorer({
  title: siteConfig.explorerTitle,
  filterFn: new Function("node", `return !${JSON.stringify(hiddenSlugs)}.includes(node.slugSegment)`) as (
    node: { slugSegment?: string },
  ) => boolean,
})

export const layout = await loadQuartzLayout({
  defaults: {
    header: [PrimaryNavigation()],
    left: [...(baseLayout.defaults.left ?? []), explorer],
    beforeBody: [breadcrumbs, articleTitle, VisitStatus(), ...articleMetadata, RouteMap()],
  },
})
export default config
