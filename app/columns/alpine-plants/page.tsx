import Link from "next/link"
import {
  ColumnArticle,
  ColumnIntro,
  PlantCard,
  Section,
  createColumnJsonLd,
  createColumnMetadata,
} from "components/elements/ColumnComponents"

const path = "/columns/alpine-plants/"
const ogImage =
  "https://upload.wikimedia.org/wikipedia/commons/6/62/Phyllodoce_nipponica_%28Mount_Tsurugi%29.JPG"
const ogImageAlt = "下向きに咲くツガザクラの花"
const title = "森林限界と高山植物——木が消えた先に広がるお花畑"
const description =
  "山を登ると、ある高さで森が途切れて視界が開けます。森林限界はなぜできるのか、本州と北海道で標高が違う理由、その上で生きるハイマツ・コマクサ・チングルマなど高山植物の暮らしを解説します。"

export const metadata = createColumnMetadata({
  path,
  title,
  description,
  keywords: [
    "森林限界",
    "高山植物",
    "高山帯",
    "ハイマツ",
    "コマクサ",
    "チングルマ",
    "お花畑",
    "雪田",
    "風衝地",
  ],
  ogImage,
  ogImageAlt,
  twitterDescription:
    "森林限界はなぜできる？本州と北海道で標高が違う理由と、その上で生きる高山植物の暮らしを解説します。",
})

const jsonLd = createColumnJsonLd({ path, title, description, ogImage })

const textStyle = {
  color: "var(--c-ink-soft)",
  fontSize: "0.9rem",
  lineHeight: 1.9,
  margin: "0 0 1rem",
}

const linkStyle = { color: "var(--c-primary)", textDecoration: "none" }

const subheadingStyle = {
  fontSize: "1rem",
  fontWeight: "bold",
  color: "var(--c-ink)",
  margin: "1.5rem 0 0.75rem",
}

const cellStyle = {
  padding: "0.6rem 0.75rem",
  borderBottom: "1px solid var(--c-border)",
  textAlign: "left" as const,
  verticalAlign: "top" as const,
}

const zones = [
  {
    name: "高山帯",
    altitude: "約2,500m〜",
    plants: "ハイマツの低木林、お花畑、岩場や砂礫地の草花",
  },
  {
    name: "亜高山帯",
    altitude: "約1,500〜2,500m",
    plants: "シラビソやオオシラビソなどの針葉樹林、ダケカンバ",
  },
  {
    name: "山地帯",
    altitude: "約500〜1,500m",
    plants: "ブナやミズナラなどの落葉広葉樹林",
  },
]

const Page = () => (
  <ColumnArticle
    emoji="🏔️"
    title={title}
    subtitle="寒さと風と雪が決める、森の終わりと花の始まり"
    jsonLd={jsonLd}
    heroImage={ogImage}
    heroAlt={ogImageAlt}
  >
    <ColumnIntro>
      {[
        "薄暗い針葉樹の森を登り続けていると、急に頭の上が明るくなり、稜線まで一気に見渡せる場所に出ます。夏山登山で、いちばん気分が上がる瞬間かもしれません。",
        "この森の切れ目が「森林限界」です。寒さや強風、積雪のために、背の高い木が森をつくれなくなる境目を指します。",
        "とはいえ、植物がいなくなるわけではありません。木の陰にならない明るい土地では、背の低い高山植物が短い夏に花を咲かせます。木が森をつくれない理由と、その先で暮らす植物の工夫を順に見ていきましょう。",
      ].map((text) => (
        <p key={text} style={{ ...textStyle, margin: 0 }}>
          {text}
        </p>
      ))}
    </ColumnIntro>

    <Section title="森林限界とは、森が途切れる高さのこと">
      <p style={textStyle}>
        標高が100m上がると、気温はおよそ0.5〜0.6℃下がります。そのため山では、ふもとから山頂に向かって植物の顔ぶれが帯のように入れ替わります。本州中部の山を例にすると、次のような並びです。
      </p>
      <div style={{ overflowX: "auto", marginBottom: "1rem" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.85rem",
            lineHeight: 1.7,
            color: "var(--c-ink-soft)",
          }}
        >
          <thead>
            <tr style={{ background: "var(--c-surface-alt)", color: "var(--c-ink)" }}>
              <th style={{ ...cellStyle, whiteSpace: "nowrap" }}>植生の帯</th>
              <th style={{ ...cellStyle, whiteSpace: "nowrap" }}>標高の目安</th>
              <th style={cellStyle}>主な植物</th>
            </tr>
          </thead>
          <tbody>
            {zones.map((zone) => (
              <tr key={zone.name}>
                <th scope="row" style={{ ...cellStyle, whiteSpace: "nowrap" }}>
                  {zone.name}
                </th>
                <td style={{ ...cellStyle, whiteSpace: "nowrap" }}>{zone.altitude}</td>
                <td style={cellStyle}>{zone.plants}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={textStyle}>
        亜高山帯と高山帯の境目が森林限界です。実際の山では一本の線でくっきり分かれず、木がだんだん低く、まばらになりながら移り変わっていきます。森が途切れた後もぽつぽつと生える木の上限は「樹木限界」と呼び、森林限界と区別することがあります。
      </p>
      <p style={{ ...textStyle, margin: 0 }}>
        森林限界の標高は土地によって変わります。本州中部では約2,500mですが、緯度の高い北海道では1,400〜1,600mほどです。北海道の山では、本州なら森の中にあたる高さで高山植物に出会えます。
      </p>
    </Section>

    <Section title="なぜ高い山では森ができないのか">
      <p style={textStyle}>
        大きな理由は、夏の暖かさが足りないことです。木は幹や枝を毎年太らせながら育ちます。気温が低く、生育できる期間も短い場所では、その成長が追いつきません。世界的には、いちばん暖かい月の平均気温が10℃前後になるあたりが森林限界の目安とされてきました。
      </p>
      <p style={textStyle}>
        風と雪も森を押し下げます。冬の強風にさらされた枝は、乾燥や、飛んでくる氷の粒で傷みます。雪が遅くまで残る斜面では、葉を広げられる期間がさらに短くなります。同じ山域でも、尾根の向きや地形によって森林限界の高さがずれるのはこのためです。
      </p>
      <h3 style={subheadingStyle}>寒さだけでは決まらない山もある</h3>
      <p style={textStyle}>
        東北の日本海側などには、亜高山帯の高さなのに針葉樹林が発達せず、低木や草原が広がる山があります。こうした場所は「偽高山帯」と呼ばれます。多雪の影響や、過去の気候変動で針葉樹林が失われた歴史が関わると考えられています。
      </p>
      <p style={{ ...textStyle, margin: 0 }}>
        富士山も少し変わっています。五合目付近の森林限界では、風で曲がった
        <Link href="/plants/281" style={linkStyle}>
          カラマツ
        </Link>
        が目立ち、その上にハイマツ帯がありません。火山としての歴史が新しく、ほかの高山から離れているため、高山植物の種類も少ない山です。
      </p>
    </Section>

    <Section title="森林限界の上に広がるハイマツの海">
      <p style={textStyle}>
        森を抜けて最初に出会う緑のじゅうたんは、多くの場合ハイマツです。れっきとしたマツの仲間ですが、幹を立てずに地面を這って広がります。
      </p>
      <PlantCard
        plantId={101}
        points={[
          "針葉が5本ずつ束になる",
          "樹高は1〜2mほどで、風の強い場所ではさらに低くなる",
          "冬は雪に埋もれることで、寒風と乾燥を避けられる",
        ]}
        tip="ハイマツの茂みはライチョウのすみかでもあります。登山道から静かに探してみましょう。"
      />
      <p style={{ ...textStyle, margin: "1rem 0 0" }}>
        背を低くすれば、強い風をまともに受けずにすみます。雪に埋もれれば、外の気温が大きく下がっても雪の中は比較的暖かく保たれます。常緑の葉があるので、雪が解けたらすぐに光合成を始められるのも強みです。
      </p>
    </Section>

    <Section title="高山植物の顔ぶれは、雪の残り方で変わる">
      <p style={textStyle}>
        高山帯はどこも同じ環境に見えて、数十m歩くだけで咲く花が変わります。鍵を握るのは雪です。風で雪が飛ばされる場所と、吹きだまる場所とでは、植物にとっての冬も夏もまるで違います。
      </p>

      <h3 style={subheadingStyle}>風衝地（ふうしょうち）：雪が積もらない稜線</h3>
      <p style={textStyle}>
        吹きさらしの稜線では、冬も雪がほとんど積もりません。雪の布団がないため土は深くまで凍り、夏は乾きやすくなります。ここで暮らすのは、地面に張りつくように育つ植物です。
      </p>
      <PlantCard
        plantId={271}
        points={[
          "小さな葉を密集させ、クッションのような株をつくる",
          "草に見えるが、常緑の小さな木",
          "夏に白い5裂の花を咲かせる",
        ]}
        tip="株の高さはわずか数cm。岩に張りついた緑のかたまりを探すと見つけやすくなります。"
      />
      <PlantCard
        plantId={204}
        points={[
          "鱗のような葉が茎に密着し、ひも状に見える",
          "岩の割れ目などに根を張る常緑の小低木",
          "7〜8月に白い釣り鐘形の花を下向きにつける",
        ]}
        tip="花のない時期はコケやヒノキの小枝にそっくり。葉の並び方に注目してください。"
      />

      <h3 style={subheadingStyle}>砂礫地：足元の石が動く斜面</h3>
      <p style={textStyle}>
        小石が崩れて動く斜面は、多くの植物が根を下ろせない場所です。裏を返せば、そこに耐えられる植物には競争相手がほとんどいません。
      </p>
      <PlantCard
        plantId={37}
        points={[
          "淡いピンクの花が、馬の顔のような形に見える",
          "細かく裂けた葉は白い粉を帯び、青白い",
          "地上部は小さいが、根を長く伸ばして体を支える",
        ]}
        tip="「高山植物の女王」と呼ばれる花です。株の周りの砂礫を踏むと根を傷めるので、ロープの外から眺めましょう。"
      />

      <h3 style={subheadingStyle}>雪田（せつでん）：夏まで雪が残るくぼ地</h3>
      <p style={textStyle}>
        風下の斜面やくぼ地には雪が厚く積もり、夏まで残ります。冬の間は雪に守られて土が凍りにくい反面、雪が解けてから次の雪が降るまでの時間はわずかです。植物は雪解けを待って一斉に芽吹き、急いで花と実をつけます。
      </p>
      <PlantCard
        plantId={102}
        points={[
          "地面を這うように広がる落葉小低木で、草ではなく木",
          "黄色い雄しべが目立つ、白い5弁の花",
          "花の後は、羽毛のような毛がついた実が風車のように開く",
        ]}
        tip="雪が解けた順に咲くため、同じ日でも花と綿毛の両方を見られることがあります。"
      />

      <h3 style={subheadingStyle}>湿り気のある草地：いわゆる「お花畑」</h3>
      <p style={textStyle}>
        雪解け水でうるおい、土もたまった斜面には、背の高めな草花が群れて咲きます。登山地図に「お花畑」と記される場所の多くは、こうした草地です。
      </p>
      <PlantCard
        plantId={272}
        points={[
          "1本の茎の先に、白い花を数輪まとめて咲かせる",
          "花びらに見える部分は萼片（がくへん）",
          "雪解け後の草地に大きな群落をつくる",
        ]}
        tip="チングルマと同じ白い花でも、こちらは茎が立ち上がり、花がまとまってつきます。"
      />
      <PlantCard
        plantId={68}
        points={[
          "光沢のある黄色い5弁の花",
          "葉は手のひら状に深く切れ込む",
          "雪渓の周辺や湿った草地に群生する",
        ]}
        tip="似た黄色い花のミヤマキンバイは、イチゴのような3枚1組の葉で見分けられます。"
      />
    </Section>

    <Section title="小さな体に詰まった、高山で生きる工夫">
      <p style={textStyle}>
        生える場所は違っても、高山植物の姿には共通点があります。まず、背が低いこと。地面の近くは風が弱く、日差しで暖まった熱も逃げにくいため、数cmの高さで暮らすほうが有利です。
      </p>
      <p style={textStyle}>
        水を守る工夫も欠かせません。
        <Link href="/plants/103" style={linkStyle}>
          イワベンケイ
        </Link>
        は厚い葉に水をため、
        <Link href="/plants/270" style={linkStyle}>
          ツガザクラ
        </Link>
        は針のように細い葉で蒸発を抑えます。
      </p>
      <p style={textStyle}>
        寿命の長さも特徴です。夏が短い高山では、1年のうちに芽生えて種を残すのは簡単ではありません。そこで多くの種が、何年もかけて少しずつ育つ多年草や小低木として暮らしています。足元の小さな株が、自分より年上ということもあり得ます。
      </p>
      <p style={{ ...textStyle, margin: 0 }}>
        高山では夏の終わりも早く訪れます。稜線で
        <Link href="/plants/237" style={linkStyle}>
          トウヤクリンドウ
        </Link>
        の淡いクリーム色の花が開くと、お花畑の季節もそろそろ終盤です。
      </p>
    </Section>

    <Section title="氷期の生き残りと、これからの高山">
      <p style={textStyle}>
        日本の高山植物には、北極周辺や北東アジアの寒い地域と共通の種や、その近縁種が多く見られます。寒冷な氷期に北から分布を広げ、暖かくなった後は涼しい山の上に残ったものがいると考えられています。山頂付近は、いわば暖かい海に浮かぶ寒い島です。
      </p>
      <p style={textStyle}>
        島の植物には逃げ場がありません。気温が上がれば、より涼しい場所を求めて上へ移るしかなく、山頂より上はないからです。大雪山系の高山帯では、チシマザサやハイマツが広がり、湿った場所の植物群落が衰えていると報告されています。南アルプスなどでは、ニホンジカがお花畑の植物を食べる被害も深刻で、防鹿柵による保護が続いています。
      </p>
      <p style={{ ...textStyle, margin: 0 }}>
        登山者にもできることがあります。登山道を外れないこと、植物を採らないこと、靴底の土や種を落としてから入山することの3つです。踏まれて土がむき出しになった場所に植物が戻るには、長い年月がかかります。次に森林限界を越えたら、まず足元の数cmの世界をのぞいてみてください。
      </p>
    </Section>

    <div style={{ fontSize: "0.75rem", color: "var(--c-muted)", lineHeight: 1.8 }}>
      <div style={{ fontWeight: "bold" }}>主な参考資料</div>
      <ul style={{ margin: "0.25rem 0 0", paddingLeft: "1.2rem" }}>
        {[
          {
            href: "https://www.ees.hokudai.ac.jp/ees/wp-content/uploads/2022/06/2015text_6.pdf",
            label: "工藤岳「高山植物と気候変動」（北海道大学）",
          },
          {
            href: "https://www.hrr.mlit.go.jp/omachi/window/pdf/syokusei.pdf",
            label: "国土交通省北陸地方整備局「北アルプスの山々と高瀬渓谷の植生」",
          },
          {
            href: "https://www.env.go.jp/park/minamialps/minami-alps_2th_shikataisakuhousin.pdf",
            label: "南アルプス高山植物等保全対策連絡会「南アルプスニホンジカ対策方針」",
          },
        ].map((source) => (
          <li key={source.href}>
            <a href={source.href} target="_blank" rel="noreferrer" style={linkStyle}>
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </div>

    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.75rem",
        padding: "1.5rem",
        fontSize: "0.8rem",
      }}
    >
      <Link href="/columns/spring-mountain-flowers" style={linkStyle}>
        春の登山で見られる花特集 →
      </Link>
      <Link href="/columns/conifer" style={linkStyle}>
        針葉樹林の簡単な見分け方 →
      </Link>
      <Link href="/columns/ericaceae-plants" style={linkStyle}>
        ツツジ科の植物たち →
      </Link>
      <Link href="/columns" style={linkStyle}>
        コラム一覧へ →
      </Link>
    </div>
  </ColumnArticle>
)

export default Page
