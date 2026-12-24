import { MetadataRoute } from "next"
import { plants, families, genera, orders } from "lib/data"
import { columns } from "lib/columns"
import { activeFeatureCollections, comparisons } from "lib/collections"
import { SEASONS, plantImages } from "lib/plants"

export const dynamic = "force-static"

const siteUrl = "https://juqa.reload.co.jp"

// lastModified は実際の更新日を持っていないため出力しない（ビルド日時を入れると検索エンジンに信用されなくなる）
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, priority: 1.0, changeFrequency: "weekly" },
    { url: `${siteUrl}/plants/`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${siteUrl}/families/`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${siteUrl}/orders/`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/genera/`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/flowers/`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/quiz/photo/`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/guide/`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/columns/`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/explore/`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/seasons/`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/features/`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/compare/`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/gallery/`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${siteUrl}/quiz/`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${siteUrl}/privacy/`, priority: 0.2, changeFrequency: "yearly" },
    { url: `${siteUrl}/credits/`, priority: 0.3, changeFrequency: "yearly" },
    { url: `${siteUrl}/about/`, priority: 0.5, changeFrequency: "yearly" },
    { url: `${siteUrl}/contact/`, priority: 0.3, changeFrequency: "yearly" },
  ]

  const columnRoutes: MetadataRoute.Sitemap = columns.map((column) => ({
    url: `${siteUrl}${column.href}/`,
    priority: 0.75,
    changeFrequency: "monthly",
  }))

  const plantRoutes: MetadataRoute.Sitemap = plants.map((plant) => ({
    url: `${siteUrl}/plants/${plant.id}/`,
    priority: 0.7,
    images: plantImages(plant).flatMap((img) => (img.local_url ? [`${siteUrl}${img.local_url}`] : [])),
  }))

  const familyRoutes: MetadataRoute.Sitemap = families.map((family) => ({
    url: `${siteUrl}/families/${family.id}/`,
    priority: 0.6,
  }))

  const taxonRoutes: MetadataRoute.Sitemap = [
    ...orders.map((o) => `${siteUrl}/orders/${o.slug}/`),
    ...genera.map((g) => `${siteUrl}/genera/${g.slug}/`),
  ].map((url) => ({ url, priority: 0.5 }))

  const collectionRoutes: MetadataRoute.Sitemap = [
    ...SEASONS.map((s) => `${siteUrl}/seasons/${s.key}/`),
    ...activeFeatureCollections.map((c) => `${siteUrl}/features/${c.slug}/`),
    ...comparisons.map((c) => `${siteUrl}/compare/${c.slug}/`),
  ].map((url) => ({ url, priority: 0.7, changeFrequency: "monthly" }))

  return [...staticRoutes, ...columnRoutes, ...plantRoutes, ...familyRoutes, ...taxonRoutes, ...collectionRoutes]
}
