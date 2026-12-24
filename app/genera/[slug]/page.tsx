import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ComparisonCard } from "components/elements/ComparisonCard"
import { Breadcrumbs, PageIntro, Section, SectionHeading } from "components/elements/layout"
import { PlantGrid } from "components/elements/PlantCard"
import { GenusList, TaxonJsonLd, TaxonOverview, TaxonPath } from "components/elements/Taxonomy"
import { comparisons } from "lib/collections"
import { genera } from "lib/data"
import { SEASONS } from "lib/plants"
import { listOgImages, siteUrl } from "lib/seo"
import { familyOfGenus, generaOfFamily, orderOfFamily, plantsOfGenus } from "lib/taxonomy"
import { clampDescription } from "lib/utils"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return genera.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const genus = genera.find((g) => g.slug === slug)
  if (!genus) return {}
  const url = `${siteUrl}/genera/${genus.slug}/`
  const list = plantsOfGenus(genus)
  const title = `${genus.name}とは？特徴と植物一覧（${list.length}種）`
  const description = clampDescription(
    `${genus.name}（${genus.scientific_name}）の特徴と、${list.slice(0, 4).map((p) => p.japanese_name).join("・")}${list.length > 4 ? "など" : ""}の写真を紹介します。${genus.description}`,
    140,
  )
  const images = listOgImages(list)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}

export default async function GenusPage({ params }: Props) {
  const { slug } = await params
  const genus = genera.find((g) => g.slug === slug)
  const family = genus && familyOfGenus(genus)
  if (!genus || !family) notFound()

  const url = `${siteUrl}/genera/${genus.slug}/`
  const order = orderOfFamily(family.id)
  const list = plantsOfGenus(genus)
  const ids = new Set(list.map((p) => p.id))
  const bloom = SEASONS.map((s) => ({ ...s, n: list.filter((p) => p.tags.includes(s.tag)).length })).filter((s) => s.n > 0)
  const genusComparisons = comparisons.filter((c) => ids.has(c.a) || ids.has(c.b)).slice(0, 8)
  const siblings = generaOfFamily(family.id).filter((g) => g !== genus)

  return (
    <div>
      <TaxonJsonLd
        taxon={genus}
        rank="Q34740"
        pageUrl={url}
        title={`${genus.name}の特徴と植物一覧`}
        parent={{ name: family.name, url: `${siteUrl}/families/${family.id}/` }}
        childTaxa={list.map((p) => ({ name: p.japanese_name, scientificName: p.scientific_name, url: `${siteUrl}/plants/${p.id}/` }))}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "ホーム" },
          { href: "/genera", label: "属から探す" },
          { href: `/families/${family.id}`, label: family.name },
          { label: genus.name },
        ]}
        currentUrl={url}
      />
      <PageIntro eyebrow={`${family.name} ・ GENUS`} title={`${genus.name}（${genus.scientific_name}）の特徴`} lead={genus.description}>
        <TaxonPath order={order} family={family} genus={genus} />
      </PageIntro>

      <TaxonOverview characteristics={genus.characteristics}>
        <p style={{ margin: 0 }}>
          収録植物 <strong style={{ fontSize: "1.2rem" }}>{list.length}</strong> 種
        </p>
        {family.classification === "被子植物" && bloom.length > 0 && (
          <p style={{ margin: "0.4rem 0 0" }}>開花：{bloom.map((s) => `${s.label} ${s.n}種`).join("・")}</p>
        )}
        <p style={{ margin: "0.8rem 0 0" }}>
          <Link href={`/families/${family.id}`}>{family.name}の特徴と植物一覧 →</Link>
        </p>
      </TaxonOverview>

      <Section labelledBy="genus-plants">
        <SectionHeading id="genus-plants" title={`${genus.name}の植物（${list.length}種）`} />
        <PlantGrid plants={list} showFeature listName={`genus_${genus.slug}`} />
      </Section>

      {genusComparisons.length > 0 && (
        <Section labelledBy="genus-compare">
          <SectionHeading id="genus-compare" title={`${genus.name}の植物の見分け方`} href="/compare" more="比較ページ一覧" />
          <ul className="grid-4" style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {genusComparisons.map((c) => (
              <li key={c.slug}>
                <ComparisonCard c={c} showLead={false} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {siblings.length > 0 && (
        <Section labelledBy="genus-siblings">
          <SectionHeading
            id="genus-siblings"
            title={`${family.name}のほかの属`}
            href={`/families/${family.id}`}
            more={`${family.name}の全${siblings.length + 1}属`}
          />
          <GenusList genera={siblings.slice(0, 6)} />
        </Section>
      )}
      <p style={{ fontSize: "0.85rem" }}>
        <Link href="/genera">← 属の一覧へ戻る</Link>
      </p>
    </div>
  )
}
