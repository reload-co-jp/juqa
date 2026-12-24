import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumbs, PageIntro, Section, SectionHeading } from "components/elements/layout"
import { PlantGrid } from "components/elements/PlantCard"
import { TaxonCard, TaxonJsonLd, TaxonOverview } from "components/elements/Taxonomy"
import { orders } from "lib/data"
import { plantsOfFamily } from "lib/plants"
import { listOgImages, siteUrl } from "lib/seo"
import { familiesOfOrder, generaOfFamily, plantsOfOrder, taxonGroupById } from "lib/taxonomy"
import { clampDescription } from "lib/utils"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return orders.map((o) => ({ slug: o.slug }))
}

const PLANT_LIMIT = 12

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const order = orders.find((o) => o.slug === slug)
  if (!order) return {}
  const url = `${siteUrl}/orders/${order.slug}/`
  const title = `${order.name}とは？特徴と含まれる科`
  const names = familiesOfOrder(order).map((f) => f.name)
  const description = clampDescription(
    `${order.name}（${order.scientific_name}）の特徴と、${names.slice(0, 4).join("・")}${names.length > 4 ? "など" : ""}の植物を写真つきで紹介します。${order.description}`,
    140,
  )
  const images = listOgImages(plantsOfOrder(order))
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}

export default async function OrderPage({ params }: Props) {
  const { slug } = await params
  const order = orders.find((o) => o.slug === slug)
  if (!order) notFound()

  const url = `${siteUrl}/orders/${order.slug}/`
  const group = taxonGroupById.get(order.group)
  const orderFamilies = familiesOfOrder(order)
  const orderPlants = plantsOfOrder(order)
  const genusCount = orderFamilies.reduce((n, f) => n + generaOfFamily(f.id).length, 0)
  const siblings = orders.filter((o) => o.group === order.group && o !== order)

  return (
    <div>
      <TaxonJsonLd
        taxon={order}
        rank="Q36602"
        pageUrl={url}
        title={`${order.name}の特徴と含まれる科`}
        childTaxa={orderFamilies.map((f) => ({ name: f.name, url: `${siteUrl}/families/${f.id}/` }))}
      />
      <Breadcrumbs
        items={[{ href: "/", label: "ホーム" }, { href: "/orders", label: "目から探す" }, { label: order.name }]}
        currentUrl={url}
      />
      <PageIntro
        eyebrow={`${group?.name} ・ ORDER`}
        title={`${order.name}（${order.scientific_name}）の特徴`}
        lead={order.description}
      />

      <TaxonOverview characteristics={order.characteristics} note={group && `${group.name}：${group.description}`}>
        <p style={{ margin: 0 }}>
          {orderFamilies.length}科・{genusCount}属・<strong style={{ fontSize: "1.2rem" }}>{orderPlants.length}</strong> 種
        </p>
      </TaxonOverview>

      <Section labelledBy="order-families">
        <SectionHeading id="order-families" title={`${order.name}の科（${orderFamilies.length}科）`} href="/families" more="科の一覧" />
        <ul className="grid-3" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {orderFamilies.map((f) => {
            const list = plantsOfFamily(f.id)
            return (
              <li key={f.id}>
                <TaxonCard href={`/families/${f.id}`} name={f.name} meta={`${list.length}種`} description={f.description} plants={list} />
              </li>
            )
          })}
        </ul>
      </Section>

      <Section labelledBy="order-plants">
        <SectionHeading
          id="order-plants"
          title={`${order.name}の植物`}
          lead={orderPlants.length > PLANT_LIMIT ? `${orderPlants.length}種のうち${PLANT_LIMIT}種を表示しています。ほかの植物は各科のページで確認できます。` : undefined}
        />
        <PlantGrid plants={orderPlants.slice(0, PLANT_LIMIT)} listName={`order_${order.slug}`} />
      </Section>

      {siblings.length > 0 && (
        <Section labelledBy="order-siblings">
          <SectionHeading id="order-siblings" title={`${group?.name}のほかの目`} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {siblings.map((o) => (
              <Link key={o.slug} href={`/orders/${o.slug}`} className="chip">
                {o.name}
              </Link>
            ))}
          </div>
        </Section>
      )}
      <p style={{ fontSize: "0.85rem" }}>
        <Link href="/orders">← 目の一覧へ戻る</Link>
      </p>
    </div>
  )
}
