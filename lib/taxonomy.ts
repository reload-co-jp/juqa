import { families, genera, orders, plants } from "lib/data"
import { familyById, plantById } from "lib/plants"

/** 系統グループ。目（lib/data/order.ts）の group と対応する */
export const TAXON_GROUPS: {
  id: TaxonGroupId
  name: string
  label: string
  description: string
  accent: string
}[] = [
  {
    id: "gymnosperms",
    name: "裸子植物",
    label: "Gymnosperms",
    description:
      "種子をむき出しで実らせる維管束植物。球果（まつぼっくり）や肉質の種皮をもつ種が多く、被子植物より古い系統。",
    accent: "#4a7a5a",
  },
  {
    id: "magnoliids",
    name: "基部被子植物・モクレン類",
    label: "Basal Angiosperms & Magnoliids",
    description:
      "被子植物の中で最も早く分岐した系統。ANA グレード（スイレン科・マツブサ科など）と、バラ類・単子葉植物とは独立に進化したモクレン類（クスノキ科・モクレン科など）を含む。",
    accent: "#7a7a3a",
  },
  {
    id: "monocots",
    name: "単子葉植物",
    label: "Monocots",
    description:
      "発芽時の子葉が1枚。葉脈が平行脈で、花被片が3の倍数になる種が多い。オモダカ目、ユリ目、キジカクシ目、イネ目などを含む。",
    accent: "#3a6a8a",
  },
  {
    id: "basal-eudicots",
    name: "真正双子葉植物（バラ類・キク類以外）",
    label: "Other Eudicots",
    description:
      "花粉に3つの溝（三溝粉）をもつ真正双子葉植物のうち、バラ類・キク類に含まれないグループ。キンポウゲ目・ヤマモガシ目・ツゲ目・ユキノシタ目・ナデシコ目を含む。",
    accent: "#7a4a8a",
  },
  {
    id: "rosids",
    name: "バラ類",
    label: "Rosids",
    description:
      "真正双子葉植物の主要系統の一つ。花弁が離生する種が多い。マメ目・バラ目・ブナ目などのマメ類と、フウロソウ目・ムクロジ目・アオイ目・アブラナ目などのアオイ類に大別される。",
    accent: "#8a3a4a",
  },
  {
    id: "asterids",
    name: "キク類",
    label: "Asterids",
    description:
      "真正双子葉植物のもう一つの主要系統。合弁花（花弁が合着）をもつ種が多い。ミズキ目・ツツジ目と、シソ目・リンドウ目・ナス目などのシソ類、キク目・セリ目・モチノキ目などのキキョウ類を含む。",
    accent: "#3a7a5a",
  },
]

export const taxonGroupById = new Map(TAXON_GROUPS.map((g) => [g.id, g]))

const orderByFamilyId = new Map(orders.flatMap((o) => o.family_ids.map((id) => [id, o] as const)))
const genusByName = new Map(genera.map((g) => [g.name, g]))

export const orderOfFamily = (familyId: number) => orderByFamilyId.get(familyId)
export const genusOfPlant = (plant: Plant) => genusByName.get(plant.genus)

export const familiesOfOrder = (order: Order) =>
  order.family_ids.map((id) => familyById.get(id)).filter((f): f is Family => Boolean(f))

export const plantsOfOrder = (order: Order) =>
  order.family_ids.flatMap((id) => plants.filter((p) => p.family_id === id))

export const plantsOfGenus = (genus: Genus) => plants.filter((p) => p.genus === genus.name)

/** 属が属する科。収録植物の科から求める */
export const familyOfGenus = (genus: Genus) => {
  const plant = plantsOfGenus(genus)[0]
  return plant && familyById.get(plant.family_id)
}

const familyIdByGenus = new Map(plants.map((p) => [p.genus, p.family_id]))

export const generaOfFamily = (familyId: number) =>
  genera.filter((g) => familyIdByGenus.get(g.name) === familyId)

/** 系統順に並べた科。どの目にも登録がない科があればビルドを止める */
export const familiesInOrder = orders.flatMap(familiesOfOrder)
if (familiesInOrder.length !== families.length)
  throw new Error("lib/data/order.ts の family_ids に登録されていない科、または重複があります")

for (const p of plantById.values())
  if (!genusByName.has(p.genus))
    throw new Error(`lib/data/genus.ts に「${p.genus}」（${p.japanese_name}）がありません`)
