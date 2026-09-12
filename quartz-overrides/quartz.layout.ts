import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import siteConfig from "./site.config.json"

const travelExplorer = Component.Explorer({
  title: siteConfig.explorerTitle,
  filterFn: (node) =>
    node.slugSegment !== "tags" && !siteConfig.hiddenTopLevel.includes(node.slugSegment),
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
    Component.ContentMeta({ separator: "·" }),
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
  beforeBody: [breadcrumbs, Component.ArticleTitle(), Component.ContentMeta({ separator: "·" })],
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
