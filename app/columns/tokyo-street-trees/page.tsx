import Link from "next/link"
import {
  ColumnArticle,
  ColumnIntro,
  PlantCard,
  Section,
  createColumnJsonLd,
  createColumnMetadata,
} from "components/elements/ColumnComponents"

const ogImage =
  "https://upload.wikimedia.org/wikipedia/commons/f/f5/2019_Jingu_Gaien_Ginkgo_Street_in_Autumn.jpg"
const ogImageAlt = "秋に黄葉した神宮外苑のいちょう並木"
const title = "東京の街路樹と並木のおすすめスポット"
const description =
  "イチョウ、ケヤキ、ソメイヨシノ、ハナミズキ、プラタナス、ユリノキなど、東京の街路樹でよく見る木の見分け方と、神宮外苑・表参道・国立大学通りなど季節ごとに歩きたい並木スポットを紹介します。"

export const metadata = createColumnMetadata({
  path: "/columns/tokyo-street-trees/",
  title,
  description,
  keywords: [
    "街路樹",
    "並木",
    "東京",
    "イチョウ並木",
    "ケヤキ並木",
    "桜並木",
    "神宮外苑",
    "表参道",
    "見分け方",
  ],
  ogImage,
  ogImageAlt,
  twitterDescription:
    "東京の街路樹でよく見る木の見分け方と、季節ごとに歩きたい並木スポットを紹介します。",
})

const jsonLd = createColumnJsonLd({
  path: "/columns/tokyo-street-trees/",
  title,
  description,
  ogImage,
})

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

type Spot = {
  name: string
  area: string
  tree: string
  treeHref: string
  season: string
  desc: string
}

const SpotList = ({ spots }: { spots: Spot[] }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
    {spots.map((spot) => (
      <div
        key={spot.name}
        style={{
          background: "var(--c-surface-alt)",
          border: "1px solid var(--c-border)",
          borderRadius: "8px",
          padding: "0.875rem 1rem",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            gap: "0.25rem 0.75rem",
            marginBottom: "0.35rem",
          }}
        >
          <span
            style={{
              color: "var(--c-ink)",
              fontSize: "0.95rem",
              fontWeight: "bold",
            }}
          >
            {spot.name}
          </span>
          <span style={{ color: "var(--c-muted)", fontSize: "0.75rem" }}>
            {spot.area}
          </span>
        </div>
        <div
          style={{
            color: "var(--c-muted)",
            fontSize: "0.78rem",
            marginBottom: "0.35rem",
          }}
        >
          主役：
          <Link href={spot.treeHref} style={linkStyle}>
            {spot.tree}
          </Link>
          ／見頃：{spot.season}
        </div>
        <p style={{ ...body, margin: 0 }}>{spot.desc}</p>
      </div>
    ))}
  </div>
)

const autumnSpots: Spot[] = [
  {
    name: "神宮外苑いちょう並木",
    area: "港区・新宿区（青山一丁目駅・外苑前駅）",
    tree: "イチョウ",
    treeHref: "/plants/5",
    season: "11月中旬〜12月上旬",
    desc: "青山通りから聖徳記念絵画館へ向かう約300mの道に、146本のイチョウが4列に並びます。絵画館側に向かって木の高さを少しずつ低く刈り込み、奥行きが強調されて見えるよう工夫されています。",
  },
  {
    name: "国営昭和記念公園 かたらいのイチョウ並木",
    area: "立川市（西立川駅・立川駅）",
    tree: "イチョウ",
    treeHref: "/plants/5",
    season: "11月中旬〜下旬",
    desc: "公園内の並木なので車道がなく、落ち葉のじゅうたんの上をゆっくり歩けます。都心より少し早めに色づく年が多いので、外苑とはしごするのもおすすめです。",
  },
  {
    name: "水元公園のメタセコイア",
    area: "葛飾区（金町駅からバス）",
    tree: "メタセコイア",
    treeHref: "/plants/282",
    season: "11月下旬〜12月上旬",
    desc: "街路樹そのものではありませんが、都内有数のメタセコイアの林があります。針葉樹なのに秋にはレンガ色に紅葉し、冬は葉を落とすという珍しい性質を観察できます。",
  },
]

const springSpots: Spot[] = [
  {
    name: "国立 大学通り",
    area: "国立市（国立駅）",
    tree: "ソメイヨシノ",
    treeHref: "/plants/1",
    season: "3月下旬〜4月上旬",
    desc: "駅から南へ約1.2kmまっすぐ延びる大通りで、桜とイチョウが並んで植えられています。春は桜、秋はイチョウの黄葉と、同じ道で2回楽しめるのが特徴です。",
  },
  {
    name: "目黒川沿い",
    area: "目黒区・品川区（中目黒駅ほか）",
    tree: "ソメイヨシノ",
    treeHref: "/plants/1",
    season: "3月下旬〜4月上旬",
    desc: "川の両岸から枝が水面に張り出し、桜のトンネルのようになります。花の時期は非常に混むので、朝の早い時間か、散り始めの花筏（はないかだ）の頃も狙い目です。",
  },
  {
    name: "千鳥ケ淵緑道",
    area: "千代田区（九段下駅・半蔵門駅）",
    tree: "ソメイヨシノ",
    treeHref: "/plants/1",
    season: "3月下旬〜4月上旬",
    desc: "皇居のお濠沿いに約700mの遊歩道が続きます。お濠の斜面から張り出した枝ぶりは、街路の並木とはまた違った迫力があります。",
  },
]

const yearRoundSpots: Spot[] = [
  {
    name: "表参道のケヤキ並木",
    area: "渋谷区・港区（表参道駅・明治神宮前駅）",
    tree: "ケヤキ",
    treeHref: "/plants/4",
    season: "4〜5月の新緑、11〜12月の紅葉",
    desc: "明治神宮の参道として整備された通りで、両側のケヤキが大きく枝を広げます。春の芽吹きの黄緑色、夏の木陰、秋の黄色から茶色への紅葉と、季節の移り変わりがよく見えます。",
  },
  {
    name: "馬場大門のケヤキ並木",
    area: "府中市（府中駅）",
    tree: "ケヤキ",
    treeHref: "/plants/4",
    season: "通年（新緑と紅葉が特におすすめ）",
    desc: "大國魂神社の参道に続く並木で、国の天然記念物に指定されています。幹の太い古木が多く、ケヤキの樹皮がうろこ状にはがれる様子をじっくり観察できます。",
  },
  {
    name: "新宿御苑のプラタナス並木とユリノキ",
    area: "新宿区（新宿御苑前駅）",
    tree: "プラタナス",
    treeHref: "/plants/72",
    season: "5月の新緑、11月の黄葉",
    desc: "フランス式整形庭園に、刈り込まれたプラタナスが4列に並びます。園内には明治期に植えられたユリノキの大木もあり、街路樹でおなじみの2種を巨木の姿で見比べられます。",
  },
  {
    name: "銀座柳通り",
    area: "中央区（銀座一丁目駅ほか）",
    tree: "シダレヤナギ",
    treeHref: "/plants/75",
    season: "4月の芽吹き〜夏",
    desc: "かつて銀座の象徴だった柳は、道路の拡幅などで一度姿を消しましたが、のちに植え直されました。ビルの谷間で風に揺れる細い枝は、街路樹の歴史を感じさせます。",
  },
]

const Page = () => {
  return (
    <ColumnArticle
      emoji="🏙️"
      title={title}
      subtitle="毎日通る道の木の名前がわかると、街歩きが植物観察に変わります"
      jsonLd={jsonLd}
      heroImage={ogImage}
      heroAlt={ogImageAlt}
      heroCredit="Photo: Kakidai / Wikimedia Commons (CC BY-SA 4.0)"
    >
      <ColumnIntro>
        {[
          "駅から会社や学校へ向かう道、毎日のように同じ木の下を通っているのに、その木の名前は知らない。そんな人は多いのではないでしょうか。",
          "実は東京の街路樹は、排気ガスや強い剪定、狭い植えますといった厳しい条件に耐えられる、限られた種類の木から選ばれています。よく使われる木は10種類ほどに絞られるので、いくつか覚えるだけで街の見え方がかなり変わります。",
          "このコラムでは、東京の街路樹でよく見る木の見分け方と、その木を気持ちよく眺められる並木スポットを季節ごとに紹介します。",
        ].map((text, i) => (
          <p
            key={i}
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

      <Section title="街路樹に選ばれる木の条件">
        <p style={body}>
          街路樹は、公園や庭の木よりもずっと過酷な環境で育ちます。根を張れる土は歩道の小さな植えますだけで、夏はアスファルトの照り返しを受け、車の排気ガスにもさらされます。
        </p>
        <p style={body}>
          そのため、次のような性質をもつ木が好んで植えられてきました。
        </p>
        <ul style={{ ...body, paddingLeft: "1.2rem" }}>
          <li>大気汚染や乾燥に強く、病害虫が少ない</li>
          <li>強く剪定しても枝を出し直す力がある</li>
          <li>
            夏に木陰をつくり、冬は葉を落として日差しを通す（落葉樹の場合）
          </li>
          <li>花や紅葉など、季節感を楽しめる</li>
        </ul>
        <p style={note}>
          東京都の木は
          <Link href="/plants/5" style={linkStyle}>
            イチョウ
          </Link>
          です。都道の街路樹でもイチョウは特に多く、東京の秋の風景をつくる代表的な木になっています。
        </p>
      </Section>

      <Section title="東京の街路樹の定番と見分け方">
        <p style={body}>
          まずは東京でよく見る街路樹を、葉や樹皮の特徴で見分けられるようにしておきましょう。
        </p>
        <PlantCard
          plantId={5}
          points={[
            "扇形で葉脈が放射状に広がる葉。ほかに似た葉の木はない",
            "秋は鮮やかな黄色に黄葉する",
            "雌雄異株で、雌の木には銀杏（ぎんなん）がなる",
          ]}
          tip="並木の足元に銀杏が落ちていれば雌の木。においで気づくこともあります"
        />
        <PlantCard
          plantId={4}
          points={[
            "幹から枝がほうき状に広がる、扇を開いたような樹形",
            "葉の縁に先のとがったギザギザ（鋸歯）が並ぶ",
            "古い木の樹皮はうろこ状にはがれ、まだら模様になる",
          ]}
          tip="冬に葉が落ちたあとの、ほうきを逆さにしたようなシルエットが目印"
        />
        <PlantCard
          plantId={72}
          points={[
            "カエデに似た手のひら形の大きな葉",
            "樹皮がはがれて白・緑・灰色の迷彩模様になる",
            "秋から冬に、鈴のような丸い実がぶら下がる",
          ]}
          tip="都内の街路樹ではモミジバスズカケノキが中心。まだらの幹で見分けます"
        />
        <PlantCard
          plantId={73}
          points={[
            "先端を切り落としたような、半纏（はんてん）形の葉",
            "5〜6月にチューリップに似た黄緑色の花が咲く",
            "高く育ち、秋は黄色に黄葉する",
          ]}
          tip="英名はチューリップツリー。花は高い位置に咲くので見上げて探します"
        />
        <PlantCard
          plantId={19}
          points={[
            "先が3つに浅く分かれたカエデの葉",
            "秋は黄色から橙、赤まで木によって色が変わる",
            "樹皮は縦に細かくはがれる",
          ]}
          tip="手のひら形が深く切れ込むイロハモミジに比べ、切れ込みが浅いのが特徴"
        />
        <PlantCard
          plantId={133}
          points={[
            "4〜5月に白やピンクの花が咲く（花びらに見えるのは総苞片）",
            "秋は赤く紅葉し、赤い実がなる",
            "葉脈が葉の縁に沿って弧を描く",
          ]}
          tip="1915年、アメリカに贈った桜の返礼として日本に届いたのが始まりとされます"
        />
      </Section>

      <Section title="秋に歩きたい黄葉・紅葉の並木">
        <p style={body}>
          東京の街路樹がいちばん華やかになるのは晩秋です。都心では11月下旬から12月上旬にイチョウの黄葉がピークを迎えます。
        </p>
        <SpotList spots={autumnSpots} />
        <p style={note}>
          イチョウの黄葉は、同じ並木でも日当たりや木ごとの差で色づくタイミングがずれます。全体が黄色になった頃に、足元の落ち葉も一緒に楽しむのがおすすめです。
        </p>
      </Section>

      <Section title="春に歩きたい桜並木">
        <p style={body}>
          <Link href="/plants/1" style={linkStyle}>
            ソメイヨシノ
          </Link>
          は、江戸時代末期に染井村（現在の豊島区駒込付近）の植木職人によって広められたと伝えられる品種です。東京生まれの桜が、いまでは東京の並木の主役のひとつになっています。
        </p>
        <SpotList spots={springSpots} />
      </Section>

      <Section title="新緑から冬木立まで楽しめる並木">
        <p style={body}>
          ケヤキやプラタナスの並木は、紅葉の時期だけでなく一年を通して表情が変わります。葉のない冬は、枝ぶりや樹皮をじっくり観察できる季節です。
        </p>
        <SpotList spots={yearRoundSpots} />
      </Section>

      <Section title="植え込みや住宅街で見つかる木">
        <p style={body}>
          大きな並木だけでなく、歩道の植え込みや住宅街の通りにも、街路樹として選ばれる木がたくさんあります。
        </p>
        <ul style={{ ...body, paddingLeft: "1.2rem" }}>
          <li>
            <Link href="/plants/158" style={linkStyle}>
              サルスベリ
            </Link>
            ：7〜9月に赤やピンクの花を長く咲かせる。つるつるの幹が目印
          </li>
          <li>
            <Link href="/plants/179" style={linkStyle}>
              シャリンバイ
            </Link>
            ：潮風や排気ガスに強い常緑低木。5月ごろに白い花が咲く
          </li>
          <li>
            <Link href="/plants/76" style={linkStyle}>
              ヤマボウシ
            </Link>
            ：ハナミズキに似た白い花が6月ごろに咲く。花の先がとがるのが違い
          </li>
          <li>
            <Link href="/plants/77" style={linkStyle}>
              エンジュ
            </Link>
            ：夏に淡い黄白色の小さな花を咲かせるマメ科の木。羽状の葉が涼しげ
          </li>
          <li>
            <Link href="/plants/3" style={linkStyle}>
              クスノキ
            </Link>
            ：常緑の大木。葉をちぎると樟脳（しょうのう）の香りがする
          </li>
        </ul>
        <p style={note}>
          街路樹の幹には、樹種名を書いた小さな札（樹名板）がついていることがあります。まずは名札のある木で特徴を覚え、名札のない木で答え合わせをすると上達が早くなります。
        </p>
      </Section>

      <Section title="季節ごとの見どころ早見表">
        <ul style={{ ...body, paddingLeft: "1.2rem" }}>
          <li>
            3月下旬〜4月上旬：ソメイヨシノの花（国立大学通り、目黒川、千鳥ケ淵）
          </li>
          <li>
            4〜5月：ハナミズキの花、ケヤキ・プラタナスの新緑（表参道、新宿御苑）
          </li>
          <li>5〜6月：ユリノキの花、ヤマボウシの花</li>
          <li>7〜9月：サルスベリの花、エンジュの花</li>
          <li>11月中旬〜12月上旬：イチョウの黄葉（神宮外苑、昭和記念公園）</li>
          <li>
            12月〜2月：落葉樹の冬木立。樹形や樹皮を観察（府中のケヤキ並木）
          </li>
        </ul>
        <p style={note}>
          見頃はその年の気温によって前後します。お出かけの前には、各公園や自治体が発信している最新の情報を確認してください。
        </p>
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
        <Link href="/columns/tree-identification-notes" style={linkStyle}>
          関連コラム：木の見分けメモ →
        </Link>
        <Link href="/columns/tree-vs-herb" style={linkStyle}>
          関連コラム：木と草のちがい →
        </Link>
      </div>
    </ColumnArticle>
  )
}

export default Page
