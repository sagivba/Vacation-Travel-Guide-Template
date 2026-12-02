import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import siteConfig from "./site.config.json"

// Quartz serializes this callback to run in the browser, where imports are unavailable.
const hiddenExplorerSlugs = JSON.stringify(["tags", ...siteConfig.hiddenTopLevel])
const travelExplorer = Component.Explorer({
  title: siteConfig.explorerTitle,
  filterFn: new Function("node", `return !${hiddenExplorerSlugs}.includes(node.slugSegment)`) as (
    node: { slugSegment: string },
  ) => boolean,
})

const breadcrumbs = Component.Breadcrumbs({ rootName: "בית", spacerSymbol: "‹" })

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [Component.PrimaryNavigation()],
  afterBody: [],
  footer: Component.Footer({
    links: {
      Quartz: "https://quartz.jzhao.xyz/",
      GitHub: "https://github.com/jackyzha0/quartz",
    },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    breadcrumbs,
    Component.ArticleTitle(),
    Component.VisitStatus(),
    Component.ContentMeta(),
    Component.TagList(),
    Component.RouteMap(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
      ],
    }),
    travelExplorer,
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [breadcrumbs, Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
      ],
    }),
    travelExplorer,
  ],
  right: [],
}
