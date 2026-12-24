import { FC, ReactNode } from "react"
import Link from "next/link"
import { JsonLd } from "components/elements/layout"
import { plantsOfGenus } from "lib/taxonomy"
import { plantThumb } from "lib/plants"
import { publisher, siteUrl } from "lib/seo"
import { color, radius } from "lib/theme"

const TABS = [
  { href: "/orders", label: "目" },
  { href: "/families", label: "科" },
  { href: "/genera", label: "属" },
]

/** 目・科・属の一覧ページを切り替えるナビゲーション */
export const TaxonTabs: FC<{ current: string }> = ({ current }) => (
  <nav aria-label="分類階級" style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" }}>
    {TABS.map((t) => (
      <Link key={t.href} href={t.href} className="chip" aria-current={t.href === current ? "page" : undefined}>
        {t.label}から探す
      </Link>
    ))}
  </nav>
)

/** 「目 › 科 › 属」の分類上の位置。最後の階級は現在のページなのでリンクしない */
export const TaxonPath: FC<{ order?: Order; family?: Family; genus?: Genus }> = ({ order, family, genus }) => {
  const items = [
    order && { href: `/orders/${order.slug}`, label: order.name },
    family && { href: `/families/${family.id}`, label: family.name },
    genus && { href: `/genera/${genus.slug}`, label: genus.name },
  ].filter((x) => x !== undefined)
  return (
    <p style={{ margin: "0.6rem 0 0", fontSize: "0.88rem", color: color.inkSoft }}>
      分類：
      {items.map((x, i) => (
        <span key={x.href}>
          {i > 0 && " › "}
          {i === items.length - 1 ? x.label : <Link href={x.href}>{x.label}</Link>}
        </span>
      ))}
    </p>
  )
}

/** 「主な特徴」と補足情報を並べた枠 */
export const TaxonOverview: FC<{ characteristics: string[]; note?: string; children: ReactNode }> = ({
  characteristics,
  note,
  children,
}) => (
  <div className="split split--wide" style={{ marginBottom: "1rem" }}>
    <div style={{ background: color.surface, border: `1px solid ${color.border}`, borderRadius: radius.lg, padding: "1.5rem" }}>
      <h2 className="serif" style={{ fontSize: "1.2rem", margin: "0 0 0.75rem" }}>
        主な特徴
      </h2>
      <ul style={{ margin: 0, paddingLeft: "1.2rem", lineHeight: 1.9 }}>
        {characteristics.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      {note && <p style={{ margin: "1rem 0 0", fontSize: "0.88rem", color: color.muted, lineHeight: 1.9 }}>{note}</p>}
    </div>
    <div style={{ background: color.primaryTint, borderRadius: radius.lg, padding: "1.25rem", fontSize: "0.88rem" }}>
      <h2 style={{ fontSize: "0.95rem", margin: "0 0 0.6rem" }}>収録データの内訳</h2>
      {children}
    </div>
  </div>
)

type TaxonCardProps = {
  href: string
  name: string
  scientificName?: string
  meta: string
  description: string
  plants: Plant[]
}

/** 目・科・属の一覧に使うカード */
export const TaxonCard: FC<TaxonCardProps> = ({ href, name, scientificName, meta, description, plants }) => (
  <Link href={href} className="card-link">
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, plants.length))}, 1fr)`,
        gap: "2px",
        background: color.surfaceAlt,
        aspectRatio: "4 / 1",
        overflow: "hidden",
      }}
    >
      {plants.slice(0, 4).map((p) => (
        <div key={p.id} className="card-photo" style={{ aspectRatio: "auto", height: "100%" }}>
          <img src={plantThumb(p)} alt="" loading="lazy" width={120} height={120} />
        </div>
      ))}
    </div>
    <div style={{ padding: "0.85rem 1rem 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem" }}>
        <h3 style={{ margin: 0, fontSize: "1.05rem", color: color.ink }}>{name}</h3>
        <span style={{ fontSize: "0.78rem", color: color.primary, fontWeight: 700, whiteSpace: "nowrap" }}>{meta}</span>
      </div>
      {scientificName && (
        <p lang="la" style={{ margin: "0.1rem 0 0", fontSize: "0.75rem", fontStyle: "italic", color: color.muted }}>
          {scientificName}
        </p>
      )}
      <p
        style={{
          margin: "0.35rem 0 0",
          fontSize: "0.8rem",
          color: color.muted,
          lineHeight: 1.7,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {description}
      </p>
      <p style={{ margin: "0.4rem 0 0", fontSize: "0.75rem", color: color.inkSoft }}>
        {plants.slice(0, 4).map((p) => p.japanese_name).join("・")}
        {plants.length > 4 && " など"}
      </p>
    </div>
  </Link>
)

export const GenusList: FC<{ genera: Genus[] }> = ({ genera }) => (
  <ul className="grid-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
    {genera.map((g) => {
      const list = plantsOfGenus(g)
      return (
        <li key={g.slug}>
          <TaxonCard
            href={`/genera/${g.slug}`}
            name={g.name}
            scientificName={g.scientific_name}
            meta={`${list.length}種`}
            description={g.description}
            plants={list}
          />
        </li>
      )
    })}
  </ul>
)

type TaxonLink = { name: string; scientificName?: string; url: string }

const toTaxon = (t: TaxonLink) => ({ "@type": "Taxon", ...t })

/** 目・属の詳細ページの構造化データ */
export const TaxonJsonLd: FC<{
  taxon: Order | Genus
  /** Wikidata の分類階級（目 = Q36602、属 = Q34740） */
  rank: string
  pageUrl: string
  title: string
  parent?: TaxonLink
  childTaxa: TaxonLink[]
}> = ({ taxon, rank, pageUrl, title, parent, childTaxa }) => (
  <JsonLd
    data={{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: title,
          description: taxon.description,
          inLanguage: "ja",
          isPartOf: { "@id": `${siteUrl}/#website` },
          mainEntity: { "@id": `${pageUrl}#taxon` },
          publisher,
        },
        {
          "@type": "Taxon",
          "@id": `${pageUrl}#taxon`,
          name: taxon.name,
          scientificName: taxon.scientific_name,
          description: taxon.description,
          url: pageUrl,
          taxonRank: `https://www.wikidata.org/entity/${rank}`,
          ...(parent ? { parentTaxon: toTaxon(parent) } : {}),
          childTaxon: childTaxa.map(toTaxon),
        },
      ],
    }}
  />
)
