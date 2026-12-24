import Link from "next/link"
import {
  ColumnArticle,
  ColumnIntro,
  PlantCard,
  Section,
  createColumnJsonLd,
  createColumnMetadata,
} from "components/elements/ColumnComponents"

const path = "/columns/prefectural-trees-flowers/"
const ogImage =
  "https://upload.wikimedia.org/wikipedia/commons/e/e2/2020-04-07_Prunus_%C3%97_yedoensis_Tambasasayama%2CHyogo%28%E4%B8%B9%E6%B3%A2%E7%AF%A0%E5%B1%B1%E5%B8%82%E7%AF%A0%E5%B1%B1%E5%B7%9D%E3%81%AE%E3%82%BD%E3%83%A1%E3%82%A4%E3%83%A8%E3%82%B7%E3%83%8E%29DSCF2986%E2%98%86%E5%BD%A1.jpg"
const ogImageAlt = "満開のソメイヨシノ。東京都の花に選ばれている"
const title = "都道府県の木・花一覧と、選ばれた植物の傾向"
const description =
  "47都道府県の木と花を地方別の一覧で紹介。木はマツとスギ、花はツツジの仲間が多いといった傾向や、木と花が同じ県、海外生まれの植物、選ばれた経緯もわかりやすく解説します。"

export const metadata = createColumnMetadata({
  path,
  title,
  description,
  keywords: [
    "都道府県の木",
    "都道府県の花",
    "県の木",
    "県の花",
    "県木",
    "県花",
    "郷土の花",
    "一覧",
  ],
  ogImage,
  ogImageAlt,
  twitterDescription:
    "47都道府県の木と花を地方別の一覧で紹介し、選ばれた植物の傾向と経緯を解説します。",
})

const jsonLd = createColumnJsonLd({ path, title, description, ogImage })

const body: React.CSSProperties = {
  color: "var(--c-ink-soft)",
  fontSize: "0.875rem",
  lineHeight: 1.85,
  margin: "0 0 0.875rem",
}

const note: React.CSSProperties = {
  background: "var(--c-surface-alt)",
  borderLeft: "3px solid var(--c-primary)",
  borderRadius: "8px",
  color: "var(--c-muted)",
  fontSize: "0.82rem",
  lineHeight: 1.8,
  margin: "0.75rem 0 0",
  padding: "0.875rem 1rem",
}

const linkStyle: React.CSSProperties = {
  color: "var(--c-primary)",
  textDecoration: "none",
}

const cell: React.CSSProperties = {
  padding: "0.55rem 0.5rem",
  borderBottom: "1px solid var(--c-border)",
  textAlign: "left",
  verticalAlign: "top",
}

const subHeading: React.CSSProperties = {
  color: "var(--c-ink)",
  fontSize: "1rem",
  fontWeight: "bold",
  margin: "1.5rem 0 0.5rem",
}

type Item = { name: string; href?: string }
type Prefecture = { name: string; trees: Item[]; flowers: Item[] }

/** 図鑑に同じ種（または総称）のページがある植物だけ href を付ける */
const regions: { name: string; prefectures: Prefecture[] }[] = [
  {
    name: "北海道・東北",
    prefectures: [
      { name: "北海道", trees: [{ name: "エゾマツ" }], flowers: [{ name: "ハマナス", href: "/plants/172" }] },
      { name: "青森県", trees: [{ name: "ヒバ" }], flowers: [{ name: "りんごの花", href: "/plants/170" }] },
      { name: "岩手県", trees: [{ name: "ナンブアカマツ", href: "/plants/22" }], flowers: [{ name: "キリ", href: "/plants/242" }] },
      { name: "宮城県", trees: [{ name: "ケヤキ", href: "/plants/4" }], flowers: [{ name: "ミヤギノハギ" }] },
      { name: "秋田県", trees: [{ name: "秋田杉", href: "/plants/9" }], flowers: [{ name: "ふきのとう", href: "/plants/44" }] },
      { name: "山形県", trees: [{ name: "さくらんぼ" }], flowers: [{ name: "べにばな" }] },
      { name: "福島県", trees: [{ name: "ケヤキ", href: "/plants/4" }], flowers: [{ name: "ネモトシャクナゲ" }] },
    ],
  },
  {
    name: "関東",
    prefectures: [
      { name: "茨城県", trees: [{ name: "ウメ", href: "/plants/16" }], flowers: [{ name: "バラ", href: "/plants/196" }] },
      { name: "栃木県", trees: [{ name: "トチノキ", href: "/plants/59" }], flowers: [{ name: "ヤシオツツジ" }] },
      { name: "群馬県", trees: [{ name: "クロマツ", href: "/plants/10" }], flowers: [{ name: "レンゲツツジ", href: "/plants/200" }] },
      { name: "埼玉県", trees: [{ name: "ケヤキ", href: "/plants/4" }], flowers: [{ name: "サクラソウ", href: "/plants/126" }] },
      { name: "千葉県", trees: [{ name: "マキ", href: "/plants/147" }], flowers: [{ name: "なのはな", href: "/plants/371" }] },
      { name: "東京都", trees: [{ name: "イチョウ", href: "/plants/5" }], flowers: [{ name: "ソメイヨシノ", href: "/plants/1" }] },
      { name: "神奈川県", trees: [{ name: "イチョウ", href: "/plants/5" }], flowers: [{ name: "ヤマユリ", href: "/plants/54" }] },
    ],
  },
  {
    name: "中部",
    prefectures: [
      { name: "新潟県", trees: [{ name: "ユキツバキ" }], flowers: [{ name: "チューリップ", href: "/plants/419" }] },
      { name: "富山県", trees: [{ name: "タテヤマスギ", href: "/plants/9" }], flowers: [{ name: "チューリップ", href: "/plants/419" }] },
      { name: "石川県", trees: [{ name: "あて（ヒバ）" }], flowers: [{ name: "クロユリ" }] },
      { name: "福井県", trees: [{ name: "マツ" }], flowers: [{ name: "スイセン", href: "/plants/98" }] },
      { name: "山梨県", trees: [{ name: "カエデ" }], flowers: [{ name: "フジザクラ" }] },
      { name: "長野県", trees: [{ name: "シラカバ", href: "/plants/288" }], flowers: [{ name: "リンドウ", href: "/plants/38" }] },
      { name: "岐阜県", trees: [{ name: "イチイ", href: "/plants/36" }], flowers: [{ name: "れんげ草", href: "/plants/131" }] },
      { name: "静岡県", trees: [{ name: "モクセイ", href: "/plants/150" }], flowers: [{ name: "ツツジ", href: "/plants/198" }] },
      { name: "愛知県", trees: [{ name: "ハナノキ" }], flowers: [{ name: "カキツバタ", href: "/plants/94" }] },
    ],
  },
  {
    name: "近畿",
    prefectures: [
      { name: "三重県", trees: [{ name: "神宮スギ", href: "/plants/9" }], flowers: [{ name: "ハナショウブ", href: "/plants/227" }] },
      { name: "滋賀県", trees: [{ name: "もみじ" }], flowers: [{ name: "シャクナゲ", href: "/plants/203" }] },
      { name: "京都府", trees: [{ name: "北山杉", href: "/plants/9" }], flowers: [{ name: "しだれ桜" }] },
      { name: "大阪府", trees: [{ name: "イチョウ", href: "/plants/5" }], flowers: [{ name: "ウメ", href: "/plants/16" }, { name: "サクラソウ", href: "/plants/126" }] },
      { name: "兵庫県", trees: [{ name: "クスノキ", href: "/plants/3" }], flowers: [{ name: "ノジギク" }] },
      { name: "奈良県", trees: [{ name: "スギ", href: "/plants/9" }], flowers: [{ name: "奈良八重桜" }] },
      { name: "和歌山県", trees: [{ name: "ウバメガシ", href: "/plants/353" }], flowers: [{ name: "ウメ", href: "/plants/16" }] },
    ],
  },
  {
    name: "中国・四国",
    prefectures: [
      { name: "鳥取県", trees: [{ name: "ダイセンキャラボク" }], flowers: [{ name: "二十世紀梨の花", href: "/plants/186" }] },
      { name: "島根県", trees: [{ name: "クロマツ", href: "/plants/10" }], flowers: [{ name: "ボタン", href: "/plants/245" }] },
      { name: "岡山県", trees: [{ name: "アカマツ", href: "/plants/22" }], flowers: [{ name: "ももの花", href: "/plants/169" }] },
      { name: "広島県", trees: [{ name: "モミジ" }], flowers: [{ name: "モミジ" }] },
      { name: "山口県", trees: [{ name: "アカマツ", href: "/plants/22" }], flowers: [{ name: "夏みかんの花" }] },
      { name: "徳島県", trees: [{ name: "ヤマモモ", href: "/plants/144" }], flowers: [{ name: "すだちの花" }] },
      { name: "香川県", trees: [{ name: "オリーブ" }], flowers: [{ name: "オリーブ" }] },
      { name: "愛媛県", trees: [{ name: "マツ" }], flowers: [{ name: "みかんの花" }] },
      { name: "高知県", trees: [{ name: "ヤナセスギ", href: "/plants/9" }], flowers: [{ name: "ヤマモモ", href: "/plants/144" }] },
    ],
  },
  {
    name: "九州・沖縄",
    prefectures: [
      { name: "福岡県", trees: [{ name: "ツツジ", href: "/plants/198" }], flowers: [{ name: "ウメ", href: "/plants/16" }] },
      { name: "佐賀県", trees: [{ name: "クス", href: "/plants/3" }], flowers: [{ name: "クスの花", href: "/plants/3" }] },
      { name: "長崎県", trees: [{ name: "ヒノキ", href: "/plants/8" }, { name: "ツバキ", href: "/plants/29" }], flowers: [{ name: "雲仙ツツジ（ミヤマキリシマ）" }] },
      { name: "熊本県", trees: [{ name: "クスノキ", href: "/plants/3" }], flowers: [{ name: "リンドウ", href: "/plants/38" }] },
      { name: "大分県", trees: [{ name: "豊後梅", href: "/plants/16" }], flowers: [{ name: "豊後梅", href: "/plants/16" }] },
      { name: "宮崎県", trees: [{ name: "フェニックス" }, { name: "ヤマザクラ", href: "/plants/17" }, { name: "オビスギ", href: "/plants/9" }], flowers: [{ name: "はまゆう" }] },
      { name: "鹿児島県", trees: [{ name: "カイコウズ" }, { name: "クスノキ", href: "/plants/3" }], flowers: [{ name: "ミヤマキリシマ" }] },
      { name: "沖縄県", trees: [{ name: "リュウキュウマツ" }], flowers: [{ name: "デイゴ", href: "/plants/445" }] },
    ],
  },
]

const Items = ({ items }: { items: Item[] }) =>
  items.map(({ name, href }, i) => (
    <span key={name}>
      {i > 0 && "、"}
      {href ? (
        <Link href={href} style={linkStyle}>
          {name}
        </Link>
      ) : (
        name
      )}
    </span>
  ))

const RegionTable = ({ prefectures }: { prefectures: Prefecture[] }) => (
  <table
    style={{
      width: "100%",
      tableLayout: "fixed",
      borderCollapse: "collapse",
      fontSize: "0.85rem",
      color: "var(--c-ink-soft)",
    }}
  >
    <thead>
      <tr>
        {["都道府県", "木", "花"].map((h, i) => (
          <th
            key={h}
            scope="col"
            style={{ ...cell, color: "var(--c-primary)", width: i === 0 ? "26%" : "37%" }}
          >
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {prefectures.map((p) => (
        <tr key={p.name}>
          <th scope="row" style={{ ...cell, color: "var(--c-ink)" }}>
            {p.name}
          </th>
          <td style={cell}>
            <Items items={p.trees} />
          </td>
          <td style={cell}>
            <Items items={p.flowers} />
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)

const GroupTable = ({ rows }: { rows: [string, number, string][] }) => (
  <table
    style={{
      width: "100%",
      borderCollapse: "collapse",
      fontSize: "0.85rem",
      color: "var(--c-ink-soft)",
      marginBottom: "0.875rem",
    }}
  >
    <thead>
      <tr>
        {["仲間", "数", "都道府県"].map((h) => (
          <th key={h} scope="col" style={{ ...cell, color: "var(--c-primary)", whiteSpace: "nowrap" }}>
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([group, count, where]) => (
        <tr key={group}>
          <th scope="row" style={{ ...cell, color: "var(--c-ink)", whiteSpace: "nowrap" }}>
            {group}
          </th>
          <td style={cell}>{count}</td>
          <td style={cell}>{where}</td>
        </tr>
      ))}
    </tbody>
  </table>
)

const Page = () => {
  return (
    <ColumnArticle
      emoji="🗾"
      title={title}
      subtitle="地元の木と花を、いくつ言えますか"
      jsonLd={jsonLd}
      heroImage={ogImage}
      heroAlt={ogImageAlt}
      heroCredit="Photo: 松岡明芳 / Wikimedia Commons (CC BY-SA 4.0)"
    >
      <ColumnIntro>
        {[
          "学校で習った気はするのに、いざ聞かれると地元の「県の木」と「県の花」が出てこない。そんな経験はないでしょうか。",
          "47都道府県を並べてみると、木ではマツとスギ、花ではツツジの仲間がよく選ばれています。果物の花を選んだ県や、木と花が同じ植物という県もあります。",
          "このコラムでは、全国の木と花を一覧にまとめたうえで、選ばれた植物の傾向と、選ばれた経緯を紹介します。",
        ].map((text) => (
          <p
            key={text}
            style={{
              margin: 0,
              color: "var(--c-ink-soft)",
              fontSize: "0.9rem",
              lineHeight: 1.9,
            }}
          >
            {text}
          </p>
        ))}
      </ColumnIntro>

      <Section title="都道府県の木・花一覧">
        <p style={body}>
          緑色の名前を押すと、その植物（地域の呼び名や品種の場合は、もとになる植物）の図鑑ページが開きます。
        </p>
        {regions.map((r) => (
          <div key={r.name}>
            <h3 style={subHeading}>{r.name}</h3>
            <RegionTable prefectures={r.prefectures} />
          </div>
        ))}
        <p style={note}>
          新潟県は「県の草花」として雪割草を、京都府は「府の草花」として嵯峨ぎくとなでしこも選んでいます。石川県と滋賀県の花は「郷土の花」という呼び方です。長崎県の木は、ヒノキが「林木」、ツバキが「花木」として分けられています。
        </p>
      </Section>

      <Section title="木の傾向：マツとスギが二大勢力">
        <p style={body}>
          同じ仲間の木をまとめて数えると、上位は次のようになります。複数の木を選んでいる県は、それぞれの木で数えています。
        </p>
        <GroupTable
          rows={[
            ["マツ", 8, "岩手、群馬、福井、島根、岡山、山口、愛媛、沖縄"],
            ["スギ", 7, "秋田、富山、三重、京都、奈良、高知、宮崎"],
            ["クスノキ", 4, "兵庫、佐賀、熊本、鹿児島"],
            ["カエデ", 4, "山梨、愛知、滋賀、広島"],
            ["ケヤキ", 3, "宮城、福島、埼玉"],
            ["イチョウ", 3, "東京、神奈川、大阪"],
          ]}
        />
        <p style={body}>
          スギは「秋田杉」「北山杉」「ヤナセスギ」のように、産地の名前で選ばれている例が目立ちます。植物としては同じスギでも、林業や木材の産地としての歴史が県の顔になっているわけです。
        </p>
        <p style={body}>
          分布の違いもよく表れています。暖かい地方に多い常緑樹のクスノキは、4県とも兵庫から西にあります。落葉樹のケヤキは、3県とも関東と東北にあります。イチョウを選んだのは東京、神奈川、大阪という大都市のある3都府県で、街路樹としておなじみの木です。
        </p>
        <PlantCard
          plantId={3}
          points={[
            "佐賀県は木も花もクスノキ",
            "鹿児島県の大クス（姶良市）は国の特別天然記念物",
            "葉の3本の太い葉脈が目立つ",
          ]}
          tip="葉をちぎると樟脳（しょうのう）の香りがします"
        />
        <PlantCard
          plantId={4}
          points={[
            "宮城・福島・埼玉の3県の木",
            "枝がほうき状に広がる樹形",
            "秋は黄色から赤褐色に色づく",
          ]}
          tip="葉が落ちた冬は、逆さのほうきのような形が遠くからでもわかります"
        />
        <p style={note}>
          北海道のエゾマツは名前に「マツ」と付きますが、クロマツやアカマツとは別のトウヒ属の木なので、マツの数には入れていません。愛知県のハナノキは、春に赤い花を咲かせるカエデの仲間です。青森県のヒバと石川県の「あて」は、どちらもヒノキアスナロを指す地域の呼び名です。
        </p>
      </Section>

      <Section title="花の傾向：最多はツツジの仲間">
        <p style={body}>
          花でいちばん多いのはサクラだと思うかもしれません。ところが仲間ごとに数えると、シャクナゲを含むツツジの仲間が7県で最多です。
        </p>
        <GroupTable
          rows={[
            ["ツツジ", 7, "福島、栃木、群馬、静岡、滋賀、長崎、鹿児島"],
            ["サクラ", 4, "東京、山梨、京都、奈良"],
            ["ウメ", 4, "大阪、和歌山、福岡、大分"],
            ["柑橘", 3, "山口、徳島、愛媛"],
          ]}
        />
        <p style={body}>
          ツツジの仲間は、山地に自生する種類が地域ごとに違います。群馬のレンゲツツジ、福島のネモトシャクナゲ、九州の火山に群れて咲くミヤマキリシマなど、土地の山の風景と結びついた花が選ばれています。サクラも、東京はソメイヨシノ、山梨はフジザクラ、京都はしだれ桜、奈良は奈良八重桜と、4都府県ですべて種類が違います。
        </p>
        <p style={body}>
          もうひとつの特徴は、果物の花です。青森のりんご、鳥取の二十世紀梨、岡山のもも、山口の夏みかん、徳島のすだち、愛媛のみかんと、特産の果物の花を選んだ県が6つあります。
        </p>
        <p style={body}>
          「花」と聞くと草花を思い浮かべますが、木に咲く花を選んだところは、大阪府を含めて32都道府県にのぼります。草花だけを選んだのは15県です。
        </p>
        <PlantCard
          plantId={200}
          points={[
            "群馬県の花",
            "高原に群生し、初夏に朱色の大きな花を咲かせる",
            "冬に葉を落とす落葉性のツツジ",
          ]}
          tip="葉や花、蜜に毒があります。花の蜜を吸わないようにしましょう"
        />
      </Section>

      <Section title="知ると話したくなる組み合わせ">
        <h3 style={{ ...subHeading, marginTop: 0 }}>木と花が同じ4県</h3>
        <p style={body}>
          香川県のオリーブ、大分県の豊後梅、広島県のモミジ、佐賀県のクスノキです。このうち広島県は、県の公式サイトによると花を正式には決めておらず、県民になじみ深いモミジを県の花としています。
        </p>
        <h3 style={subHeading}>片方では木、もう片方では花</h3>
        <p style={body}>
          同じ植物でも、県によって役割が変わります。
          <Link href="/plants/144" style={linkStyle}>
            ヤマモモ
          </Link>
          は徳島県では木、お隣の高知県では花です。ウメは茨城県の木で、大阪府や和歌山県、福岡県の花でもあります。ツツジも、静岡県では花、福岡県では木に選ばれています。
        </p>
        <h3 style={subHeading}>名前は違っても同じツツジ</h3>
        <p style={body}>
          長崎県の「雲仙ツツジ」は、鹿児島県の花と同じミヤマキリシマのことです。植物図鑑にはウンゼンツツジという別の種類も載っているので、調べるときは注意しましょう。
        </p>
        <h3 style={subHeading}>海外生まれの植物</h3>
        <p style={body}>
          郷土のシンボルは、日本に自生する植物とは限りません。新潟県と富山県のチューリップは球根の産地、香川県のオリーブは小豆島での栽培で知られています。宮崎県のフェニックスと鹿児島県のカイコウズ（アメリカデイゴ）は、南国らしい景色をつくる木です。イチョウも、古い時代に中国から伝わったとされています。
        </p>
        <PlantCard
          plantId={445}
          points={[
            "沖縄県の花",
            "春から初夏に、燃えるような赤い花を咲かせる",
            "鹿児島県の木カイコウズと同じデイゴ属",
          ]}
          tip="隣り合う2県のシンボルが、どちらも赤い花の咲くデイゴの仲間です"
        />
      </Section>

      <Section title="いつ、どうやって選ばれたのか">
        <p style={body}>
          花のきっかけは1954年（昭和29年）です。NHKや日本交通公社、植物友の会などが共同で「郷土の花」を選び、植物学者の牧野富太郎らが選定に加わりました。多くの県が、このときの花を県の花として受け継いでいます。
        </p>
        <p style={body}>
          木は1966年（昭和41年）に決まったところが多くあります。1970年の大阪万博を記念して毎日新聞社が「緑のニッポン全国運動」を提唱し、各地で郷土の木を選ぶ動きが広がりました。
        </p>
        <p style={body}>
          住民の投票が決め手になった例もあります。東京都では、ケヤキ、イチョウ、ソメイヨシノの3つを候補にはがき投票を行い、1位のイチョウが都の木になりました。静岡県では10の候補から投票を募り、2,169票のモクセイが、1,918票のサクラを抑えて選ばれています。
        </p>
        <p style={body}>
          その後に決まったものや、増えたものもあります。東京都の花がソメイヨシノに決まったのは1984年です。鹿児島県は1966年のカイコウズに続き、1970年にクスノキを県木に加えました。宮崎県も2003年に、ヤマザクラとオビスギを追加しています。
        </p>
      </Section>

      <Section title="地元のシンボルを探してみよう">
        <p style={body}>
          県の木や花は、県庁や大きな公園、学校の敷地によく植えられています。旅先でも、その土地の木と花を知っておくと、駅前の植え込みや山の花に目が向くようになります。
        </p>
        <p style={body}>
          花の時期は
          <Link href="/flowers" style={linkStyle}>
            開花カレンダー
          </Link>
          で、木の見分け方は
          <Link href="/guide" style={linkStyle}>
            見分け方ガイド
          </Link>
          で調べられます。
        </p>
        <div style={note}>
          <p style={{ margin: "0 0 0.5rem" }}>
            一覧は2026年12月時点で確認した内容です。表記や指定は変わることがあるため、正式な情報は各都道府県の公式サイトで確認してください。仲間ごとの数は、一覧をもとに当サイトで集計しました。
          </p>
          <p style={{ margin: 0 }}>
            参考：
            {[
              ["都道府県のシンボルの一覧（Wikipedia）", "https://ja.wikipedia.org/wiki/都道府県のシンボルの一覧"],
              ["農林水産省 aff 2017年2月号", "https://www.maff.go.jp/j/pr/aff/1702/spe1_01.html"],
              ["東京都", "https://www.metro.tokyo.lg.jp/tosei/tokyoto/profile/gaiyo/monsho"],
              ["静岡県", "https://www.pref.shizuoka.jp/kensei/information/kengaiyo/1040885/1016968.html"],
              ["広島県", "https://www.pref.hiroshima.lg.jp/soshiki/19/kids-02.html"],
              ["鹿児島県", "https://www.pref.kagoshima.jp/aa02/pr/gaiyou/profile/symbol2.html"],
            ].map(([label, href], i) => (
              <span key={href}>
                {i > 0 && "、"}
                <a href={href} target="_blank" rel="noreferrer" style={linkStyle}>
                  {label}
                </a>
              </span>
            ))}
          </p>
        </div>
      </Section>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.75rem",
          padding: "1.5rem",
          fontSize: "0.85rem",
        }}
      >
        <Link href="/columns" style={linkStyle}>
          コラム一覧へ →
        </Link>
        <Link href="/columns/city-trees-flowers" style={linkStyle}>
          関連コラム：市町村の木・花の傾向と、個性的な選び方 →
        </Link>
        <Link href="/columns/university-company-plants" style={linkStyle}>
          関連コラム：大学と企業のシンボルになった花と木 →
        </Link>
        <Link href="/columns/tokyo-street-trees" style={linkStyle}>
          関連コラム：東京の街路樹と並木のおすすめスポット →
        </Link>
        <Link href="/columns/ericaceae-plants" style={linkStyle}>
          関連コラム：ツツジ科の植物たち →
        </Link>
      </div>
    </ColumnArticle>
  )
}

export default Page
