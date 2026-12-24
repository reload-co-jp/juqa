import Link from "next/link"
import {
  ColumnArticle,
  ColumnIntro,
  PlantCard,
  Section,
  createColumnJsonLd,
  createColumnMetadata,
} from "components/elements/ColumnComponents"

const path = "/columns/city-trees-flowers/"
const ogImage =
  "https://upload.wikimedia.org/wikipedia/commons/1/15/Hydrangea_of_Shimoda_%E4%B8%8B%E7%94%B0%E3%81%AE%E3%81%82%E3%81%98%E3%81%95%E3%81%84_%282630826953%29.jpg"
const ogImageAlt = "下田のアジサイ。静岡県下田市の花に選ばれている"
const title = "市町村の木・花の傾向と、個性的な選び方"
const description =
  "市の木・市の花・町の花にはどんな植物が選ばれているのか。20の政令指定都市の一覧と、全国815自治体の研究、北海道と静岡県の例から、定番の植物と個性的な選び方を紹介します。"

export const metadata = createColumnMetadata({
  path,
  title,
  description,
  keywords: [
    "市の木",
    "市の花",
    "市町村の木",
    "市町村の花",
    "町の花",
    "政令指定都市",
    "一覧",
  ],
  ogImage,
  ogImageAlt,
  twitterDescription:
    "20の政令指定都市の一覧と全国調査の結果から、市町村の木と花の傾向を紹介します。",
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

/** 図鑑に同じ種（または総称）のページがある植物だけ href を付ける */
const cities: { name: string; trees: Item[]; flowers: Item[] }[] = [
  { name: "札幌市", trees: [{ name: "ライラック", href: "/plants/356" }], flowers: [{ name: "スズラン", href: "/plants/123" }] },
  { name: "仙台市", trees: [{ name: "ケヤキ", href: "/plants/4" }], flowers: [{ name: "ハギ" }] },
  { name: "さいたま市", trees: [{ name: "ケヤキ", href: "/plants/4" }], flowers: [{ name: "サクラソウ", href: "/plants/126" }] },
  { name: "千葉市", trees: [{ name: "ケヤキ", href: "/plants/4" }], flowers: [{ name: "オオガハス", href: "/plants/432" }] },
  { name: "横浜市", trees: [{ name: "イチョウ", href: "/plants/5" }, { name: "ケヤキ", href: "/plants/4" }, { name: "サザンカ", href: "/plants/30" }, { name: "サンゴジュ", href: "/plants/81" }, { name: "シイ", href: "/plants/21" }, { name: "ツバキ", href: "/plants/29" }], flowers: [{ name: "バラ", href: "/plants/196" }] },
  { name: "川崎市", trees: [{ name: "ツバキ", href: "/plants/29" }], flowers: [{ name: "ツツジ", href: "/plants/198" }] },
  { name: "相模原市", trees: [{ name: "ケヤキ", href: "/plants/4" }], flowers: [{ name: "アジサイ", href: "/plants/31" }] },
  { name: "新潟市", trees: [{ name: "ヤナギ" }], flowers: [{ name: "チューリップ", href: "/plants/419" }] },
  { name: "静岡市", trees: [{ name: "ハナミズキ", href: "/plants/133" }], flowers: [{ name: "タチアオイ" }] },
  { name: "浜松市", trees: [{ name: "マツ" }], flowers: [{ name: "ミカン" }] },
  { name: "名古屋市", trees: [{ name: "クスノキ", href: "/plants/3" }], flowers: [{ name: "ユリ" }] },
  { name: "京都市", trees: [{ name: "シダレヤナギ", href: "/plants/75" }, { name: "タカオカエデ", href: "/plants/2" }, { name: "カツラ", href: "/plants/71" }], flowers: [{ name: "ツバキ", href: "/plants/29" }, { name: "ツツジ", href: "/plants/198" }, { name: "サトザクラ" }] },
  { name: "大阪市", trees: [], flowers: [{ name: "サクラ" }, { name: "パンジー" }] },
  { name: "堺市", trees: [{ name: "ヤナギ" }], flowers: [{ name: "ハナショウブ", href: "/plants/227" }] },
  { name: "神戸市", trees: [{ name: "サザンカ", href: "/plants/30" }], flowers: [{ name: "アジサイ", href: "/plants/31" }] },
  { name: "岡山市", trees: [{ name: "クロガネモチ", href: "/plants/148" }], flowers: [{ name: "キク", href: "/plants/244" }] },
  { name: "広島市", trees: [{ name: "クスノキ", href: "/plants/3" }], flowers: [{ name: "キョウチクトウ", href: "/plants/333" }] },
  { name: "北九州市", trees: [{ name: "イチイガシ" }], flowers: [{ name: "ツツジ", href: "/plants/198" }, { name: "ヒマワリ", href: "/plants/39" }] },
  { name: "福岡市", trees: [{ name: "クロガネモチ", href: "/plants/148" }], flowers: [{ name: "フヨウ", href: "/plants/336" }, { name: "サザンカ", href: "/plants/30" }] },
  { name: "熊本市", trees: [{ name: "イチョウ", href: "/plants/5" }], flowers: [{ name: "肥後ツバキ", href: "/plants/29" }] },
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

const Table = ({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) => (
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
        {head.map((h) => (
          <th key={h} scope="col" style={{ ...cell, color: "var(--c-primary)", whiteSpace: "nowrap" }}>
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([first, ...rest], i) => (
        <tr key={i}>
          <th scope="row" style={{ ...cell, color: "var(--c-ink)", whiteSpace: "nowrap" }}>
            {first}
          </th>
          {rest.map((c, j) => (
            <td key={j} style={cell}>
              {c}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

const Page = () => {
  return (
    <ColumnArticle
      emoji="🏘️"
      title={title}
      subtitle="県の花より身近で、県の花より個性的です"
      jsonLd={jsonLd}
      heroImage={ogImage}
      heroAlt={ogImageAlt}
      heroCredit="Photo: Yamaguchi Yoshiaki / Wikimedia Commons (CC BY-SA 2.0)"
    >
      <ColumnIntro>
        {[
          "マンホールのふたや市役所の花壇、広報紙の表紙で、同じ花を何度も見かけたことはないでしょうか。それは「市の花」や「町の花」かもしれません。",
          "都道府県と同じように、多くの市町村も木や花をシンボルに選んでいます。定番はツツジやサクラですが、わさびやラベンダー、その島の名前が付いた花を選んだまちもあります。",
          "市町村は全国に1,700以上あるため、このコラムでは20の政令指定都市の一覧と、全国調査、北海道と静岡県の例から、選ばれ方の傾向を紹介します。",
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

      <Section title="全国の「市の花」で多いのはツツジとサクラ">
        <p style={body}>
          東京大学や岡山大学などの研究グループは、792市と東京23区を合わせた815自治体の公式サイトを調べ、1952年から2021年までに制定された793件の「市の花」を分析しました。制定件数の多い上位5種は、ツツジ、サクラ、キク、サツキ、コスモスです。
        </p>
        <p style={body}>
          制定の件数には1993年頃を境に2つの山があり、後の時期ほど選ばれる花の種類が多様になっていました。「市の特産品である」「地域の固有種である」といった、その土地ならではの理由で選ばれる確率も、近年になるほど上がっています。
        </p>
        <p style={note}>
          市の花は、市政の周年記念や市町村合併の節目に制定されることがよくあります。この研究は市と特別区の「花」が対象で、町村や「木」は含まれていません。
        </p>
      </Section>

      <Section title="20の政令指定都市の木・花一覧">
        <p style={body}>
          緑色の名前を押すと、その植物（品種などの場合は、もとになる植物）の図鑑ページが開きます。
        </p>
        <Table
          head={["市", "木", "花"]}
          rows={cities.map((c) => [
            c.name,
            c.trees.length ? <Items key="t" items={c.trees} /> : "確認できず",
            <Items key="f" items={c.flowers} />,
          ])}
        />
        <p style={body}>
          木で最も多いのはケヤキで、仙台、さいたま、千葉、横浜、相模原の5市です。いずれも東日本にあり、県の木と同じ傾向が見られます。ヤナギも新潟、京都、堺の3市が選びました。
        </p>
        <p style={body}>
          横浜市は、市民に親しまれている6種を「市民の木」に定めています。福岡市の花は、夏がフヨウ、冬がサザンカという季節ごとの選び方です。
        </p>
        <p style={note}>
          「花木」を別に選んでいる市もあります。千葉市はキョウチクトウ、堺市はツツジ、岡山市はサルスベリです。
        </p>
      </Section>

      <Section title="まちの歴史が見える花と木">
        <h3 style={{ ...subHeading, marginTop: 0 }}>広島市のキョウチクトウ</h3>
        <p style={body}>
          「75年間は草木も生えない」と言われた被爆後の焦土に、いち早く咲いた花とされています。復興に取り組む市民に希望と力を与えた花として、1973年の市民投票で選ばれました。平和記念日の8月6日の頃に咲きます。
        </p>
        <PlantCard
          plantId={333}
          points={[
            "広島市の花、千葉市の花木",
            "夏に赤やピンク、白の花を長く咲かせる",
            "細長くかたい葉が、枝の同じ位置から3枚ずつ出る",
          ]}
          tip="枝や葉に強い毒があります。口に入れたり、枝を箸や串の代わりに使ったりしないでください"
        />
        <h3 style={subHeading}>札幌市のライラックとスズラン</h3>
        <p style={body}>
          1960年に、市民の投票で決まりました。ライラックは「さっぽろライラックまつり」でも親しまれている、初夏の札幌を代表する花木です。
        </p>
        <h3 style={subHeading}>名古屋市のユリとクスノキ</h3>
        <p style={body}>
          ユリが選ばれたのは1950年で、都道府県の「郷土の花」の選定より4年早い決定でした。公募で集まった100種以上の花の中で1位になっています。クスノキは1972年に、7つの候補から市民の人気投票で選ばれました。
        </p>
        <h3 style={subHeading}>千葉市のオオガハス</h3>
        <p style={body}>
          1951年に市内の検見川の地層から見つかった、約2000年前とされる実から育ったハスです。発掘した大賀一郎博士の名前が付いています。
        </p>
      </Section>

      <Section title="北海道：寒さに強い木と北国の花">
        <p style={body}>
          北海道がまとめた179市町村の一覧（2014年3月時点）を集計すると、本州の都市とはまったく違う顔ぶれになります。
        </p>
        <Table
          head={["区分", "植物", "市町村数"]}
          rows={[
            ["木", <Link key="a" href="/plants/74" style={linkStyle}>ナナカマド</Link>, "34"],
            ["木", <Link key="b" href="/plants/36" style={linkStyle}>イチイ</Link>, "28"],
            ["木", <Link key="c" href="/plants/288" style={linkStyle}>シラカンバ</Link>, "18"],
            ["花", <Link key="d" href="/plants/198" style={linkStyle}>ツツジ</Link>, "37"],
            ["花", <Link key="e" href="/plants/172" style={linkStyle}>ハマナス</Link>, "15"],
            ["花", "エゾムラサキツツジ", "14"],
            ["花", <Link key="f" href="/plants/123" style={linkStyle}>スズラン</Link>, "13"],
          ]}
        />
        <p style={body}>
          全国でおなじみのツツジは、北海道でも首位でした。一方、木の上位3種は、どれも寒い土地でよく育つ木です。政令指定都市で人気のケヤキやクスノキは、1つも入っていません。
        </p>
        <PlantCard
          plantId={74}
          points={[
            "北海道の市町村の木で最多の34",
            "秋の真っ赤な紅葉と、冬まで残る赤い実が美しい",
            "葉は小さな葉が羽のように並ぶ形",
          ]}
          tip="雪をかぶった赤い実は、北海道の街路樹でよく見られる冬の景色です"
        />
      </Section>

      <Section title="ここにしかない花、特産品を選んだまち">
        <h3 style={{ ...subHeading, marginTop: 0 }}>土地の名前が付いた植物</h3>
        <ul style={{ ...body, paddingLeft: "1.2rem" }}>
          <li>北海道利尻富士町：リシリヒナゲシ</li>
          <li>北海道様似町：ヒダカソウ</li>
          <li>静岡県裾野市：アシタカツツジ（愛鷹山にちなむ名前）</li>
          <li>静岡県河津町：河津桜（町の木）</li>
          <li>静岡県熱海市：アタミザクラ（市の木）</li>
        </ul>
        <h3 style={subHeading}>特産品や観光の花</h3>
        <ul style={{ ...body, paddingLeft: "1.2rem" }}>
          <li>北海道余市町：リンゴ（木も花も）</li>
          <li>北海道仁木町：サクランボ（町の木）</li>
          <li>北海道苫小牧市：ハスカップ</li>
          <li>北海道上富良野町、中富良野町：ラベンダー</li>
          <li>北海道北竜町：ヒマワリ</li>
          <li>静岡県伊豆市：わさび</li>
          <li>静岡県島田市、菊川市、牧之原市：茶（市の木）</li>
          <li>静岡県浜松市：ミカン</li>
        </ul>
        <p style={body}>
          静岡県の木はモクセイですが、県内の茶どころでは茶の木が市の木に選ばれています。県の単位では見えにくい地域の産業が、市町村のシンボルには表れているのです。
        </p>
        <p style={note}>
          北海道北斗市のように、春はサクラ、夏はマリーゴールド、秋はムクゲと、季節ごとに花を選んだまちもあります。
        </p>
      </Section>

      <Section title="自分のまちの木と花を調べるには">
        <p style={body}>
          市町村の公式サイトで「市の概要」や「市のシンボル」といったページを開くと、多くの場合、木と花が載っています。決まった年や理由まで書かれていれば、合併や記念の年など、まちの節目も見えてきます。名前がわかったら、
          <Link href="/plants" style={linkStyle}>
            植物図鑑
          </Link>
          で特徴を調べて、近所で探してみましょう。
        </p>
        <p style={body}>
          都道府県の木と花は、
          <Link href="/columns/prefectural-trees-flowers" style={linkStyle}>
            都道府県の木・花一覧
          </Link>
          にまとめています。自分の県と市を見比べると、同じ植物を選んでいるまちも見つかります。たとえば、さいたま市は木も花も埼玉県と同じケヤキとサクラソウです。
        </p>
        <div style={note}>
          <p style={{ margin: "0 0 0.5rem" }}>
            政令指定都市の一覧は2026年12月に確認した内容で、大阪市の木は資料で確認できませんでした。北海道の集計は、一覧の表記をもとに当サイトで数えたものです。複数の植物を選んだ市町村は、それぞれに数えています。指定は変わることがあるため、正式な情報は各市町村の公式サイトで確認してください。
          </p>
          <p style={{ margin: 0 }}>
            参考：
            {[
              ["「市の花」の多様化に関する研究（岡山大学）", "https://www.okayama-u.ac.jp/up_load_files/press_r6/press20241226-11.pdf"],
              ["北海道", "https://www.pref.hokkaido.lg.jp/sr/sky/homepage/midori/midori-homepage/kitohana_00.html"],
              ["静岡県", "https://www.pref.shizuoka.jp/kensei/shichozaisei/1044883/1012122.html"],
              ["千葉市", "https://www.city.chiba.jp/faq/toshi/koenryokuchi/ryokusei/1212.html"],
              ["名古屋市", "https://www.city.nagoya.jp/shisei/gaiyou/1013729/1013732.html"],
              ["岡山市", "https://www.city.okayama.jp/shisei/0000020681.html"],
              ["広島市", "https://www.city.hiroshima.lg.jp/living/park-green/1021378/1006063/1026377/1003339.html"],
              ["各市の項目（Wikipedia）", "https://ja.wikipedia.org/wiki/政令指定都市"],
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
        <Link href="/columns/prefectural-trees-flowers" style={linkStyle}>
          関連コラム：都道府県の木・花一覧と、選ばれた植物の傾向 →
        </Link>
        <Link href="/columns/university-company-plants" style={linkStyle}>
          関連コラム：大学と企業のシンボルになった花と木 →
        </Link>
        <Link href="/columns/tokyo-street-trees" style={linkStyle}>
          関連コラム：東京の街路樹と並木のおすすめスポット →
        </Link>
      </div>
    </ColumnArticle>
  )
}

export default Page
