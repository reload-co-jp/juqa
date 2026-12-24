import Link from "next/link"
import {
  ColumnArticle,
  ColumnIntro,
  PlantCard,
  Section,
  createColumnJsonLd,
  createColumnMetadata,
} from "components/elements/ColumnComponents"

const path = "/columns/university-company-plants/"
const ogImage =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Camellia_japonica_NBG.jpg/1280px-Camellia_japonica_NBG.jpg"
const ogImageAlt = "濃い緑の葉の中で咲くピンクのツバキ"
const title = "大学と企業のシンボルになった花と木"
const description =
  "大学の「学花」や校章、企業のマークや包装紙には、どんな植物が選ばれているのか。東京大学のイチョウ、京都大学のクスノキ、資生堂の椿、高島屋のバラなど、選ばれた理由とともに紹介します。"

export const metadata = createColumnMetadata({
  path,
  title,
  description,
  keywords: [
    "学花",
    "大学の花",
    "大学の木",
    "校章 植物",
    "企業 シンボル 花",
    "社章 植物",
    "花椿マーク",
    "日立の樹",
  ],
  ogImage,
  ogImageAlt,
  twitterDescription:
    "東京大学のイチョウ、資生堂の椿、高島屋のバラなど、大学と企業のシンボルになった植物を由来とともに紹介します。",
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
      emoji="🎓"
      title={title}
      subtitle="校章やロゴの植物には、その場所ならではの理由があります"
      jsonLd={jsonLd}
      heroImage={ogImage}
      heroAlt={ogImageAlt}
      heroCredit="Photo: PumpkinSky / Wikimedia Commons (CC BY-SA 3.0)"
    >
      <ColumnIntro>
        {[
          "大学の校章や、デパートの包装紙、化粧品のマーク。よく見ると、植物が描かれていることに気づきます。",
          "県の木や市の花と同じように、大学や企業にも花や木をシンボルにしているところがあります。キャンパスに生えていた、創業期の人気商品だった、創立者の願いを込めたなど、選ばれた理由はさまざまです。",
          "このコラムでは、公式サイトなどで由来を確認できた大学と企業の例を集め、選び方の傾向を紹介します。",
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

      <Section title="「花や木を決める」と「マークに使う」の2種類">
        <p style={body}>
          植物をシンボルにする方法は、大きく2つに分かれます。1つは「学花」や「大学の木」のように、花や木そのものを正式に決める方法です。もう1つは、校章やロゴマークの図柄に植物を使う方法です。
        </p>
        <p style={body}>
          自治体では1つ目の方法が一般的ですが、大学や企業ではマークの図柄として使う例が目立ちます。ここでは両方を取り上げます。
        </p>
      </Section>

      <Section title="花や木を正式に決めた大学・学園">
        <Table
          head={["大学・学園", "植物", "決まった年"]}
          rows={[
            ["北星学園大学", <Link key="356" href="/plants/356" style={linkStyle}>ライラック</Link>, "1991年"],
            ["明治薬科大学", <>木：<Link key="78" href="/plants/78" style={linkStyle}>タイサンボク</Link>、花：ムラサキ</>, "2018年"],
            ["自由学園", <>木：<Link key="4" href="/plants/4" style={linkStyle}>ケヤキ</Link>、<Link key="22" href="/plants/22" style={linkStyle}>アカマツ</Link>、花：<Link key="16" href="/plants/16" style={linkStyle}>ウメ</Link>、<Link key="14" href="/plants/14" style={linkStyle}>スミレ</Link></>, "2022年（ウメは1952年から）"],
            ["近畿大学", <Link key="16" href="/plants/16" style={linkStyle}>ウメ</Link>, "記載なし"],
          ]}
        />
        <h3 style={subHeading}>北星学園大学のライラック</h3>
        <p style={body}>
          開学30周年記念事業の一環として、校章や学歌とともに制定されました。校章の全体の形はライラックの花弁を表し、谷川俊太郎さんが作詞した学歌にもライラックが登場します。大学のある札幌市も、市の木にライラックを選んでいます。
        </p>
        <PlantCard
          plantId={356}
          points={[
            "北星学園大学の学花、札幌市の木",
            "紫や白の小さな花が、大きな房になって咲く",
            "葉はハート形で、縁にギザギザがない",
          ]}
          tip="花の先は4つに裂けるのが基本。5つに裂けた花は幸運のしるしとされます"
        />
        <h3 style={subHeading}>明治薬科大学のタイサンボクとムラサキ</h3>
        <p style={body}>
          清瀬キャンパスの開校20周年に制定されました。タイサンボクは花言葉の「前途洋々」に、学生の将来への願いを重ねています。ムラサキは学歌に歌われ、根が「紫根（しこん）」という生薬になる植物で、薬学の大学らしい選び方です。
        </p>
        <h3 style={subHeading}>自由学園のケヤキ、アカマツ、ウメ、スミレ</h3>
        <p style={body}>
          創立100周年を機に、都道府県や市区町村のシンボルを参考にして、学生も参加しながら選びました。アンケートには273件の回答が集まり、学園や地域との関わり、親しみやすさ、生物多様性といった基準で絞り込んでいます。
        </p>
        <h3 style={subHeading}>近畿大学のウメ</h3>
        <p style={body}>
          「梅花霜雪を経て開く」という言葉とともに、厳しい自然を越えて春いちばんに咲く花として掲げられています。学園章も、ウメの花弁を表したデザインです。
        </p>
      </Section>

      <Section title="校章やロゴに植物を使う大学">
        <Table
          head={["大学", "植物", "由来や背景"]}
          rows={[
            ["東京大学", <Link key="5" href="/plants/5" style={linkStyle}>イチョウ</Link>, "1948年に銀杏のバッジを制定。2004年に形と配色を整えた「東大マーク」に"],
            ["大阪大学", <Link key="5" href="/plants/5" style={linkStyle}>イチョウ</Link>, "医学部の源流にあたる学校の時代から使われてきた。今のロゴは1991年から"],
            ["京都大学", <Link key="3" href="/plants/3" style={linkStyle}>クスノキ</Link>, "百周年時計台記念館の前に立つ木がモチーフ"],
            ["九州大学", "マツ", "1949年の図案公募で選ばれた。当時、周辺に松原が広がっていた"],
            ["北海道大学", <Link key="163" href="/plants/163" style={linkStyle}>エンレイソウ</Link>, "キャンパスに自生する花。1950年の公募で選ばれた"],
            ["岩手大学", <Link key="242" href="/plants/242" style={linkStyle}>キリ</Link>, "岩手県の花。公募と全学生の投票を経て1952年に制定"],
            ["筑波大学", <Link key="242" href="/plants/242" style={linkStyle}>キリ</Link>, "前身の東京高等師範学校が1903年に定めた徽章を受け継ぐ"],
            ["早稲田大学", "イネ", "1906年に「稲葉の上に大学の二字」のデザインに"],
          ]}
        />
        <p style={body}>
          並べてみると、キャンパスやその周りで見られる植物が多いことがわかります。クスノキ、松原、エンレイソウは、学生が毎日目にしていた風景そのものです。
        </p>
        <p style={body}>
          もう1つの特徴は、学生が選定に関わっていることです。九州大学では70人の学生から153点の図案が集まり、農学部の学生の案が採用されました。
        </p>
        <PlantCard
          plantId={5}
          points={[
            "東京大学と大阪大学のマークのモチーフ",
            "扇形の葉に、付け根から枝分かれする葉脈が走る",
            "日本社会事業大学の創立80周年マークにも登場",
          ]}
          tip="東大マークは2枚の葉を、黄葉の黄色とスクールカラーの淡青で塗り分けています"
        />
        <PlantCard
          plantId={163}
          points={[
            "北海道大学のシンボルマークのモチーフの仲間",
            "大きな葉が3枚、輪になって付く",
            "春の落葉樹林の、明るい林床で見られる",
          ]}
          tip="葉も、がくも3枚ずつ。「3」がそろう形が、図案にしやすい植物です"
        />
      </Section>

      <Section title="企業のシンボルになった植物">
        <h3 style={{ ...subHeading, marginTop: 0 }}>資生堂の椿</h3>
        <p style={body}>
          「花椿マーク」は1915年、初代社長の福原信三の図案をもとに生まれました。水を張ったガラスの器に、椿の花と葉を浮かべた様子を描いたものです。化粧品部を開いた頃の主力商品が「花椿香油」で、花椿といえば資生堂と連想されていたことが、社内資料に理由として残っています。
        </p>
        <PlantCard
          plantId={29}
          points={[
            "日本に自生する代表的なツバキ",
            "厚くつやのある葉を一年中つける",
            "種からとれる椿油は、髪や肌の手入れに使われてきた",
          ]}
          tip="花が丸ごと落ちるのがツバキ、花びらが1枚ずつ散るのがサザンカです"
        />
        <h3 style={subHeading}>高島屋のバラ</h3>
        <p style={body}>
          バラの包装紙が登場したのは、戦後復興期の1952年です。当時の社長、飯田慶三が、美の象徴として愛されるバラを高島屋の花にしたいと考えました。以来、
          <Link href="/plants/196" style={linkStyle}>
            バラ
          </Link>
          は高島屋のシンボルになり、包装紙のデザインは現在4代目です。
        </p>
        <h3 style={subHeading}>日立グループのモンキーポッド</h3>
        <p style={body}>
          「この木なんの木」の歌で知られる「日立の樹」は、ハワイ・オアフ島のモアナルア・ガーデンにあるモンキーポッドです。1973年からテレビCMに登場し、日立は公園側と契約を結んで撮影権を得ています。日本で見られる
          <Link href="/plants/26" style={linkStyle}>
            ネムノキ
          </Link>
          と同じマメ科で、花の形もよく似ています。
        </p>
        <h3 style={subHeading}>三菱のマークに隠れた植物</h3>
        <p style={body}>
          三菱のスリーダイヤは、創業者の岩崎家の家紋「三階菱」と、土佐藩主だった山内家の家紋「三ツ柏」を組み合わせたものがもとになっています。三ツ柏は
          <Link href="/plants/352" style={linkStyle}>
            カシワ
          </Link>
          の葉を3枚並べた紋です。菱形の「ひし」も、水草のヒシから来たという説があります。
        </p>
        <h3 style={subHeading}>月桂冠と山眞産業</h3>
        <p style={body}>
          京都・伏見の酒蔵、月桂冠は、1905年に勝利と栄光のシンボルとして「月桂冠」を酒の名前に採用しました。月桂冠は、
          <Link href="/plants/331" style={linkStyle}>
            ゲッケイジュ
          </Link>
          の枝葉で編んだ冠のことです。桜の花びらなどの製菓材料を扱う名古屋の山眞産業は、2005年に桜をモチーフにした社章へ変えています。
        </p>
      </Section>

      <Section title="自治体と比べてわかる選び方の違い">
        <ul style={{ ...body, paddingLeft: "1.2rem" }}>
          <li>
            都道府県や市町村：地域に自生する植物、特産品、街路樹が中心。住民の投票で決めることも多い
          </li>
          <li>
            大学：キャンパスで見られる植物が中心。ウメやライラックのように、教育の願いを込めた花もある
          </li>
          <li>
            企業：商品や事業との結び付き、伝えたいイメージが中心。創業者や社長の考えが強く表れる
          </li>
        </ul>
        <p style={body}>
          今回調べた範囲では、「社花」や「社木」を正式に決めたと公表している企業は見つかりませんでした。企業では、花や木を決めるよりも、商標や包装紙、CMを通して植物のイメージが定着していくようです。
        </p>
        <p style={body}>
          母校や勤め先のマークにも、植物が隠れているかもしれません。見つけたら、
          <Link href="/plants" style={linkStyle}>
            植物図鑑
          </Link>
          で本物の葉や花と見比べてみましょう。
        </p>
        <div style={note}>
          <p style={{ margin: "0 0 0.5rem" }}>
            2026年12月に確認できた例を紹介したもので、すべての大学や企業を網羅した一覧ではありません。各マークの権利は、それぞれの大学や企業にあります。
          </p>
          <p style={{ margin: 0 }}>
            参考：
            {[
              ["東京大学", "https://www.u-tokyo.ac.jp/ja/about/public-relations/b01_05_01.html"],
              ["大阪大学", "https://www.osaka-u.ac.jp/en/guide/name-logo"],
              ["京都大学", "https://www.kyoto-u.ac.jp/ja/about/operation/symbol/vi"],
              ["九州大学", "https://www.kyushu-u.ac.jp/f/36492/KU-UIdesignmanual_jp_02.pdf"],
              ["北海道大学", "https://www.global.hokudai.ac.jp/about/university-symbol/"],
              ["岩手大学", "https://www.iwate-u.ac.jp/about/public/vi.html"],
              ["筑波大学", "https://www.tsukuba.ac.jp/about/public-booklets-overview/pdf/ut-outline-2020.pdf"],
              ["早稲田大学", "https://www.waseda.jp/culture/archives/?p=7475"],
              ["北星学園大学", "https://www.hokusei.ac.jp/about/symbol/"],
              ["明治薬科大学", "https://www.my-pharm.ac.jp/koho/idea/symbol/"],
              ["自由学園", "https://www.jiyu.ac.jp/blog/envir/82981"],
              ["近畿大学", "https://www.kindai.ac.jp/about-kindai/corporation/symbol/"],
              ["日本社会事業大学", "https://www.jcsw.ac.jp/information/entry-2471.html"],
              ["資生堂", "https://hanatsubaki-journal.shiseido.com/article/1786/"],
              ["高島屋", "https://www.takashimaya.co.jp/shopping/gift/story/service/FA19146"],
              ["日立製作所", "https://www.hitachi.co.jp/New/cnews/month/2007/02/0209.html"],
              ["三菱電機", "https://www.mitsubishielectric.co.jp/ja/about/history/logo/"],
              ["月桂冠（同志社大学の年表資料）", "https://bs.doshisha.ac.jp/attach/page/BUSINESS-PAGE-JA-319/153723/file/07-03-Kawaguchi_Fujimoto-FINAL-DBC.pdf"],
              ["山眞産業", "https://www.yamashin-sangyo.co.jp/company/"],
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
        <Link href="/columns/city-trees-flowers" style={linkStyle}>
          関連コラム：市町村の木・花の傾向と、個性的な選び方 →
        </Link>
      </div>
    </ColumnArticle>
  )
}

export default Page
