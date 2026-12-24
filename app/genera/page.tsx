import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs, JsonLd, PageIntro } from "components/elements/layout"
import { TaxonTabs } from "components/elements/Taxonomy"
import { genera, orders } from "lib/data"
import { siteUrl } from "lib/seo"
import { familiesOfOrder, generaOfFamily, plantsOfGenus } from "lib/taxonomy"
import { color, radius } from "lib/theme"

const pageUrl = `${siteUrl}/genera/`
const title = "属から探す — 植物の属一覧"
const description = `植物を属ごとに分類した一覧です。サクラ属・カエデ属・コナラ属など${genera.length}属の特徴と、所属する植物を確認できます。`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title, description, url: pageUrl, type: "website" },
  twitter: { card: "summary", title, description },
}

export default function GeneraPage() {
  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": pageUrl,
          url: pageUrl,
          name: "属一覧",
          description,
          inLanguage: "ja",
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: genera.length,
            itemListElement: genera.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: g.name,
              url: `${siteUrl}/genera/${g.slug}/`,
            })),
          },
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "ホーム" }, { label: "属から探す" }]} currentUrl={pageUrl} />
      <PageIntro
        eyebrow="GENERA"
        title="属から探す"
        lead={`属は、よく似た種どうしをまとめた分類の単位で、学名の最初の語にあたります。収録植物が含まれる${genera.length}属を、目と科の系統順に並べました。`}
      />
      <TaxonTabs current="/genera" />

      {orders.map((order) => (
        <section key={order.slug} aria-labelledby={`${order.slug}-title`} style={{ margin: "2rem 0" }}>
          <h2 id={`${order.slug}-title`} className="serif" style={{ margin: "0 0 0.75rem", fontSize: "1.25rem" }}>
            <Link href={`/orders/${order.slug}`} style={{ color: color.ink }}>
              {order.name}
            </Link>
          </h2>
          <div style={{ background: color.surface, border: `1px solid ${color.border}`, borderRadius: radius.lg, padding: "1rem 1.1rem", display: "grid", gap: "1rem" }}>
            {familiesOfOrder(order).map((family) => (
              <div key={family.id}>
                <h3 style={{ margin: "0 0 0.45rem", fontSize: "0.92rem" }}>
                  <Link href={`/families/${family.id}`}>{family.name}</Link>
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {generaOfFamily(family.id).map((g) => (
                    <li key={g.slug}>
                      <Link href={`/genera/${g.slug}`} className="chip">
                        {g.name}
                        <span style={{ fontSize: "0.72rem", color: color.muted }}>{plantsOfGenus(g).length}種</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
