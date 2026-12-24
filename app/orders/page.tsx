import type { Metadata } from "next"
import { Breadcrumbs, JsonLd, PageIntro } from "components/elements/layout"
import { TaxonCard, TaxonTabs } from "components/elements/Taxonomy"
import { orders } from "lib/data"
import { siteUrl } from "lib/seo"
import { plantsOfOrder, TAXON_GROUPS } from "lib/taxonomy"
import { color } from "lib/theme"

const pageUrl = `${siteUrl}/orders/`
const title = "目から探す — 植物の目一覧"
const description = `植物を目（もく）ごとに分類した一覧です。バラ目・キク目など${orders.length}目の特徴と、含まれる科を確認できます。`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title, description, url: pageUrl, type: "website" },
  twitter: { card: "summary", title, description },
}

export default function OrdersPage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": pageUrl,
          url: pageUrl,
          name: "目一覧",
          description,
          inLanguage: "ja",
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: orders.length,
            itemListElement: orders.map((o, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: o.name,
              url: `${siteUrl}/orders/${o.slug}/`,
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "ホーム" }, { label: "目から探す" }]} currentUrl={pageUrl} />
      <PageIntro
        eyebrow="ORDERS"
        title="目から探す"
        lead={`目（もく）は、近い科どうしをまとめた分類の単位です。収録植物が含まれる${orders.length}目を、APG IV 分類体系を基本に系統順で並べました。`}
      />
      <TaxonTabs current="/orders" />
      {TAXON_GROUPS.map((group) => {
        const list = orders.filter((o) => o.group === group.id)
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} style={{ margin: "2.5rem 0", scrollMarginTop: "7rem" }}>
            <div style={{ borderLeft: `4px solid ${group.accent}`, paddingLeft: "1rem", marginBottom: "1.25rem" }}>
              <h2 id={`${group.id}-title`} className="serif" style={{ margin: 0, fontSize: "1.35rem" }}>
                {group.name}
                <span style={{ fontSize: "0.8rem", color: color.muted, fontFamily: "var(--font-sans)", marginLeft: "0.6rem", fontWeight: 400 }}>
                  {list.length}目
                </span>
              </h2>
              <p style={{ margin: "0.35rem 0 0", fontSize: "0.88rem", color: color.muted, maxWidth: "48rem" }}>{group.description}</p>
            </div>
            <ul className="grid-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {list.map((o) => (
                <li key={o.slug}>
                  <TaxonCard
                    href={`/orders/${o.slug}`}
                    name={o.name}
                    scientificName={o.scientific_name}
                    meta={`${o.family_ids.length}科`}
                    description={o.description}
                    plants={plantsOfOrder(o)}
                  />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
