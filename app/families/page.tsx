import type { Metadata } from "next"
import { FC } from "react"
import Link from "next/link"
import { families, orders, plants } from "lib/data"
import { plantThumb } from "lib/plants"
import { color } from "lib/theme"
import { Breadcrumbs, JsonLd, PageIntro } from "components/elements/layout"
import { TaxonTabs } from "components/elements/Taxonomy"
import { siteUrl } from "lib/seo"
import { familiesOfOrder, TAXON_GROUPS } from "lib/taxonomy"

const pageUrl = `${siteUrl}/families/`
const description = `植物を科ごとに分類した一覧です。バラ科・キク科など${families.length}科の特徴と所属する植物を確認できます。`

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": pageUrl,
      url: pageUrl,
      name: "科一覧",
      description,
      numberOfItems: families.length,
      inLanguage: "ja",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${pageUrl}#itemlist` },
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#itemlist`,
      name: "科一覧",
      numberOfItems: families.length,
      itemListElement: families.map((family, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/families/${family.id}/`,
        item: {
          "@type": "Taxon",
          name: family.name,
          description: family.description,
        },
      })),
    },
  ],
}

export const metadata: Metadata = {
  title: "科から探す — 植物の科一覧",
  description,
  keywords: ["科一覧", "植物の科", "バラ科", "キク科", "植物分類", "植物図鑑"],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "科一覧",
    description,
    url: pageUrl,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "科一覧",
    description,
  },
}

const allGroups = TAXON_GROUPS.map((g) => {
  const groupOrders = orders.filter((o) => o.group === g.id)
  return { ...g, orders: groupOrders, familyCount: groupOrders.reduce((n, o) => n + o.family_ids.length, 0) }
})

const FamiliesPage: FC = () => {
  return (
    <div>
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ href: "/", label: "ホーム" }, { label: "科から探す" }]} currentUrl={pageUrl} />
      <PageIntro
        eyebrow="FAMILIES"
        title="科から探す"
        lead={`収録している${families.length}科を、APG IV 分類体系の系統順にグループ分けしました。同じ科の植物は花や実のつくりに共通点があります。`}
      />

      <TaxonTabs current="/families" />

      <nav aria-label="グループ" style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "2.5rem" }}>
        {allGroups.map((group) => (
          <a key={group.id} href={`#${group.id}`} className="chip">
            <span aria-hidden="true" style={{ width: "0.6rem", height: "0.6rem", borderRadius: "50%", background: group.accent }} />
            {group.name}
            <span style={{ fontSize: "0.72rem", color: color.muted }}>{group.familyCount}科</span>
          </a>
        ))}
      </nav>

      {allGroups.map((group) => {
        const groupFamilies = group.orders.flatMap((order) => familiesOfOrder(order).map((family) => ({ family, order })))
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} style={{ marginBottom: "3rem", scrollMarginTop: "7rem" }}>
            <div style={{ borderLeft: `4px solid ${group.accent}`, paddingLeft: "1rem", marginBottom: "1.25rem" }}>
              <h2 id={`${group.id}-title`} className="serif" style={{ margin: 0, fontSize: "1.35rem" }}>
                {group.name}
                <span style={{ fontSize: "0.8rem", color: color.muted, fontFamily: "var(--font-sans)", marginLeft: "0.6rem", fontWeight: 400 }}>
                  {group.label}・{groupFamilies.length}科
                </span>
              </h2>
              <p style={{ margin: "0.35rem 0 0", fontSize: "0.88rem", color: color.muted, maxWidth: "48rem" }}>{group.description}</p>
            </div>
            <ul className="grid-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {groupFamilies.map(({ family, order }) => {
                const familyPlants = plants.filter((p) => p.family_id === family.id)
                return (
                  <li key={family.id}>
                    <Link href={`/families/${family.id}`} className="card-link">
                      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, familyPlants.length))}, 1fr)`, gap: "2px", background: color.surfaceAlt, aspectRatio: "4 / 1", overflow: "hidden" }}>
                        {familyPlants.slice(0, 4).map((plant) => (
                          <div key={plant.id} className="card-photo" style={{ aspectRatio: "auto", height: "100%" }}>
                            <img src={plantThumb(plant)} alt="" loading="lazy" width={120} height={120} />
                          </div>
                        ))}
                      </div>
                      <div style={{ padding: "0.85rem 1rem 1rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem" }}>
                          <h3 style={{ margin: 0, fontSize: "1.05rem", color: color.ink }}>{family.name}</h3>
                          <span style={{ fontSize: "0.78rem", color: color.primary, fontWeight: 700, whiteSpace: "nowrap" }}>{familyPlants.length}種</span>
                        </div>
                        <p style={{ margin: "0.35rem 0 0", fontSize: "0.8rem", color: color.muted, lineHeight: 1.7, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {family.description}
                        </p>
                        <p style={{ margin: "0.4rem 0 0", fontSize: "0.75rem", color: color.inkSoft }}>
                          {order.name} ／{" "}
                          {familyPlants.slice(0, 4).map((p) => p.japanese_name).join("・")}
                          {familyPlants.length > 4 && " など"}
                        </p>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

export default FamiliesPage
