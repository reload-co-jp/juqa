/** 属の説明。name は Plant.genus と一致させる。slug は学名（属名）の小文字 */
export const genera: Genus[] = [
  {
    slug: "cerasus",
    name: "サクラ属",
    scientific_name: "Cerasus",
    description:
      "北半球の温帯に分布する落葉樹の属。日本にはヤマザクラやオオシマザクラなどの野生種があり、多くの園芸品種の親になった。ウメやモモとまとめて広義のスモモ属（Prunus）に含める分類もある。",
    characteristics: [
      "花に長い花柄がある",
      "花びらの先が切れ込む",
      "樹皮に横向きの皮目が目立つ",
    ],
  },
  {
    slug: "rosa",
    name: "バラ属",
    scientific_name: "Rosa",
    description:
      "北半球に広く分布する低木やつる植物の属。日本のノイバラやハマナスは、園芸バラの改良にも使われた。",
    characteristics: [
      "茎にとげがある",
      "葉は奇数羽状複葉",
      "花托がふくらんで「ローズヒップ」と呼ばれる実になる",
    ],
  },
  {
    slug: "sanguisorba",
    name: "ワレモコウ属",
    scientific_name: "Sanguisorba",
    description:
      "北半球の温帯に分布する多年草の属。花びらのない小さな花が集まり、丸い穂や細長い穂をつくる。",
    characteristics: [
      "葉は奇数羽状複葉",
      "花に花びらがなく萼片が色づく",
      "小花が密な穂になる",
    ],
  },
  {
    slug: "sorbus",
    name: "ナナカマド属",
    scientific_name: "Sorbus",
    description:
      "北半球の温帯や山地に多い落葉樹の属。秋の紅葉と赤い実が美しく、寒い地方では街路樹にも使われる。アズキナシは別属に分ける分類もある。",
    characteristics: [
      "白い小花が平たく集まって咲く",
      "秋に赤い小さな実が房になる",
      "冬も実が枝に残りやすい",
    ],
  },
  {
    slug: "potentilla",
    name: "キジムシロ属",
    scientific_name: "Potentilla",
    description:
      "北半球の温帯から寒帯に多い草本の属。道ばたから高山まで生育し、多くは黄色い5弁花を咲かせる。",
    characteristics: [
      "葉は3出複葉か羽状・掌状の複葉",
      "花びらは5枚",
      "萼の外側にもう1輪の副萼がある",
    ],
  },
  {
    slug: "sieversia",
    name: "チングルマ属",
    scientific_name: "Sieversia",
    description:
      "東アジア北部からアリューシャン列島の寒冷地に分布する小さな属。日本では高山の雪渓周辺に咲くチングルマが知られる。",
    characteristics: [
      "草のように見える小さな落葉低木",
      "花は白い5弁",
      "花後に羽毛状の花柱が伸びる",
    ],
  },
  {
    slug: "photinia",
    name: "カナメモチ属",
    scientific_name: "Photinia",
    description:
      "アジアの暖地を中心に分布する樹木の属。新芽が赤くなるものが生垣によく使われる。落葉性のカマツカは別属に分ける分類もある。",
    characteristics: [
      "白い小花が枝先に集まる",
      "葉の縁に細かい鋸歯がある",
      "秋に赤い実がなる",
    ],
  },
  {
    slug: "kerria",
    name: "ヤマブキ属",
    scientific_name: "Kerria",
    description:
      "ヤマブキ1種だけからなる属。日本と中国に分布し、山吹色という色名のもとになった。",
    characteristics: [
      "花びらは5枚で黄色",
      "葉は互い違いにつく",
      "枝が緑色で弓なりに垂れる",
    ],
  },
  {
    slug: "spiraea",
    name: "シモツケ属",
    scientific_name: "Spiraea",
    description:
      "北半球の温帯に分布する落葉低木の属。ユキヤナギやコデマリなど、庭木として親しまれる種が多い。",
    characteristics: [
      "小さな5弁花が多数集まる",
      "株元から多くの枝を出す",
      "実は乾いて裂ける小さな袋状",
    ],
  },
  {
    slug: "malus",
    name: "リンゴ属",
    scientific_name: "Malus",
    description:
      "北半球の温帯に分布する落葉樹の属。果樹のリンゴのほか、花を楽しむハナカイドウや野生のズミを含む。",
    characteristics: [
      "花柱の根元が合着する",
      "花は白〜淡紅色の5弁",
      "花托がふくらんだ「ナシ状果」をつける",
    ],
  },
  {
    slug: "prunus",
    name: "スモモ属",
    scientific_name: "Prunus",
    description:
      "北半球の温帯に多い樹木の属。モモ・スモモ・アンズ・ウメなど、春の花と果実の両方が親しまれる種を含む。広い意味ではサクラの仲間も含める。",
    characteristics: [
      "花びらは5枚で雄しべが多い",
      "葉柄や葉の基部に蜜腺があるものが多い",
      "実の中に硬い核が1つある",
    ],
  },
  {
    slug: "eriobotrya",
    name: "ビワ属",
    scientific_name: "Eriobotrya",
    description:
      "アジアの暖地に分布する常緑樹の属。日本では果樹のビワが暖かい地方で栽培される。",
    characteristics: [
      "厚く大きな葉に粗い鋸歯がある",
      "葉裏や花序に毛が多い",
      "ビワは冬に花が咲き初夏に実る",
    ],
  },
  {
    slug: "rhaphiolepis",
    name: "シャリンバイ属",
    scientific_name: "Rhaphiolepis",
    description:
      "東アジアから東南アジアの暖地に分布する常緑樹の属。乾燥や潮風に強いシャリンバイは、道路の植え込みにも使われる。",
    characteristics: [
      "葉は革質で光沢がある",
      "花は白〜淡紅色の5弁",
      "実は黒紫色に熟す",
    ],
  },
  {
    slug: "crataegus",
    name: "サンザシ属",
    scientific_name: "Crataegus",
    description:
      "北半球の温帯に分布する落葉低木から小高木の属。実を薬用や菓子に使う種があり、欧米では生垣にも利用される。",
    characteristics: [
      "枝にとげがある",
      "葉は切れ込むものが多い",
      "白い5弁花のあとに赤い実がなる",
    ],
  },
  {
    slug: "pyrus",
    name: "ナシ属",
    scientific_name: "Pyrus",
    description:
      "ユーラシアと北アフリカに分布する落葉樹の属。果樹のナシやセイヨウナシを含む。",
    characteristics: [
      "花は白い5弁で葯が紅紫色のものが多い",
      "花柱は根元まで離れている",
      "果肉に石細胞があり、しゃりしゃりする",
    ],
  },
  {
    slug: "pseudocydonia",
    name: "カリン属",
    scientific_name: "Pseudocydonia",
    description:
      "中国原産のカリン1種だけからなる属。香りのよい実を果実酒やのど飴に使う。",
    characteristics: [
      "樹皮がはがれてまだら模様になる",
      "葉の縁に細かい鋸歯がある",
      "実は大きな楕円形で表面がなめらか",
    ],
  },
  {
    slug: "cydonia",
    name: "マルメロ属",
    scientific_name: "Cydonia",
    description:
      "西アジア原産のマルメロ1種だけからなる属。古くから地中海沿岸などで栽培され、実はジャムや菓子に使われる。",
    characteristics: [
      "葉の縁に鋸歯がない",
      "花は枝先に1つずつ咲く",
      "実の表面が綿毛に覆われる",
    ],
  },
  {
    slug: "chaenomeles",
    name: "ボケ属",
    scientific_name: "Chaenomeles",
    description:
      "東アジアに分布する落葉低木の属。春早くに咲く花が好まれ、庭木や盆栽として多くの品種が作られた。",
    characteristics: [
      "枝にとげがある",
      "花は枝にほとんど直接つく",
      "香りのよい硬い実がなる",
    ],
  },
  {
    slug: "cotoneaster",
    name: "コトネアスター属",
    scientific_name: "Cotoneaster",
    description:
      "ユーラシアと北アフリカに分布する低木の属。中国からヒマラヤに種類が多く、枝を広げる種は地面を覆う植栽に使われる。",
    characteristics: [
      "葉は小さく鋸歯がない",
      "花は小さな5弁で白〜淡紅色",
      "赤い実が多数つく",
    ],
  },
  {
    slug: "stephanandra",
    name: "コゴメウツギ属",
    scientific_name: "Stephanandra",
    description:
      "東アジアに分布する落葉低木の小さな属。山地の林縁に生え、米粒のような小花が名の由来になった。近年はスグリウツギ属に含める分類もある。",
    characteristics: [
      "葉は互い違いにつき、羽状に切れ込む",
      "白い小さな5弁花が集まる",
      "枝が細く弓なりに垂れる",
    ],
  },
  {
    slug: "rhodotypos",
    name: "シロヤマブキ属",
    scientific_name: "Rhodotypos",
    description:
      "シロヤマブキ1種だけからなる属。東アジアに分布し、日本では庭木としてよく見られる。",
    characteristics: [
      "花びらは4枚で白い",
      "葉が対生する",
      "光沢のある黒い実が4個ずつつく",
    ],
  },
  {
    slug: "acer",
    name: "カエデ属",
    scientific_name: "Acer",
    description:
      "北半球の温帯を中心に分布する樹木の属。日本には20種以上が自生し、紅葉の名所をつくる木として親しまれる。",
    characteristics: [
      "葉が対生する",
      "2枚の翼をもつ翼果がなる",
      "手のひら状に裂ける葉が多い",
    ],
  },
  {
    slug: "aesculus",
    name: "トチノキ属",
    scientific_name: "Aesculus",
    description:
      "北半球の温帯に分布する落葉樹の属。日本のトチノキや、街路樹のセイヨウトチノキ（マロニエ）を含む。",
    characteristics: [
      "葉は対生する掌状複葉",
      "花は大きな円錐状に集まる",
      "クリに似た大きな種子が入る",
    ],
  },
  {
    slug: "cinnamomum",
    name: "ニッケイ属",
    scientific_name: "Cinnamomum",
    description:
      "アジアの熱帯から暖地に分布する常緑樹の属。シナモンの原料になる種を含み、葉や樹皮に香りがある。クスノキは別属に分ける分類もある。",
    characteristics: [
      "葉をもむと香りがする",
      "3本の葉脈が目立つものが多い",
      "実は黒紫色に熟す",
    ],
  },
  {
    slug: "machilus",
    name: "タブノキ属",
    scientific_name: "Machilus",
    description:
      "アジアの熱帯から暖地に分布する常緑高木の属。日本では海岸近くの照葉樹林をつくるタブノキが代表的。",
    characteristics: [
      "冬芽が大きく鱗片に包まれる",
      "葉に3本の脈は目立たない",
      "実の根元に花被片が残る",
    ],
  },
  {
    slug: "lindera",
    name: "クロモジ属",
    scientific_name: "Lindera",
    description:
      "アジアの温帯から熱帯に多い樹木の属。クロモジの枝は香りがよく、和菓子に添える楊枝に使われる。",
    characteristics: [
      "雌株と雄株に分かれる",
      "黄緑色の小花が傘状に集まる",
      "枝や葉に香りがある",
    ],
  },
  {
    slug: "neolitsea",
    name: "シロダモ属",
    scientific_name: "Neolitsea",
    description:
      "アジアの熱帯から暖地に分布する常緑樹の属。日本では暖地の林に生えるシロダモが知られる。",
    characteristics: [
      "葉が枝先に集まる",
      "3本の葉脈が目立つ",
      "葉裏が白みを帯びるものが多い",
    ],
  },
  {
    slug: "laurus",
    name: "ゲッケイジュ属",
    scientific_name: "Laurus",
    description:
      "地中海沿岸などに分布する常緑樹の小さな属。乾かした葉はローリエと呼ばれ、料理の香りづけに使われる。",
    characteristics: [
      "葉に強い香りがある",
      "雌株と雄株に分かれる",
      "葉の縁が波打つ",
    ],
  },
  {
    slug: "zelkova",
    name: "ケヤキ属",
    scientific_name: "Zelkova",
    description:
      "東アジアと西アジア、地中海の島に離れて分布する落葉樹の小さな属。日本のケヤキは街路樹や建築材として重要。",
    characteristics: [
      "葉の縁に規則正しい鋸歯がある",
      "実に翼がない",
      "枝がほうき状に広がる",
    ],
  },
  {
    slug: "ulmus",
    name: "ニレ属",
    scientific_name: "Ulmus",
    description:
      "北半球の温帯に分布する樹木の属。寒い地方では、ハルニレが街路樹や公園の大木として親しまれる。",
    characteristics: [
      "葉の基部が左右でずれる",
      "葉の表面がざらつくものが多い",
      "実は平たく、周りに翼がある",
    ],
  },
  {
    slug: "ginkgo",
    name: "イチョウ属",
    scientific_name: "Ginkgo",
    description:
      "現存する種がイチョウ1種だけの属。中生代に栄えた仲間の生き残りで、「生きた化石」と呼ばれる。",
    characteristics: [
      "葉は扇形で葉脈が二又に分かれる",
      "雌株と雄株に分かれる",
      "種子（ぎんなん）の外側ににおいがある",
    ],
  },
  {
    slug: "quercus",
    name: "コナラ属",
    scientific_name: "Quercus",
    description:
      "北半球に広く分布する大きな属。落葉するナラ類と常緑のカシ類を含み、日本の雑木林や照葉樹林をつくる。",
    characteristics: [
      "どんぐりが1つずつ殻斗に入る",
      "雄花の穂が垂れ下がる",
      "殻斗の模様が種を見分ける手がかりになる",
    ],
  },
  {
    slug: "castanopsis",
    name: "シイ属",
    scientific_name: "Castanopsis",
    description:
      "アジアの熱帯から暖地に分布する常緑樹の属。日本では照葉樹林の主役で、花の時期には強い香りが漂う。",
    characteristics: [
      "殻斗がどんぐり全体を包む",
      "葉裏が褐色や灰色を帯びる",
      "どんぐりは渋みが少なく食べられる",
    ],
  },
  {
    slug: "fagus",
    name: "ブナ属",
    scientific_name: "Fagus",
    description:
      "北半球の温帯に分布する落葉高木の属。日本では、ブナが冷温帯の森を代表する木になっている。",
    characteristics: [
      "樹皮が灰色でなめらか",
      "三角形の実が殻斗に2つずつ入る",
      "冬芽が細長くとがる",
    ],
  },
  {
    slug: "castanea",
    name: "クリ属",
    scientific_name: "Castanea",
    description:
      "北半球の温帯に分布する落葉樹の属。実は古くから食用にされ、日本では縄文時代から利用されてきた。",
    characteristics: [
      "殻斗が鋭いとげのある「いが」になる",
      "葉は細長く、縁に針状の鋸歯が並ぶ",
      "花に強いにおいがある",
    ],
  },
  {
    slug: "lithocarpus",
    name: "マテバシイ属",
    scientific_name: "Lithocarpus",
    description:
      "アジアの熱帯から暖地に多い常緑樹の属。日本ではマテバシイが公園や街路に植えられる。",
    characteristics: [
      "雄花の穂が上を向く",
      "葉は厚く、鋸歯がないものが多い",
      "どんぐりは硬く、2年かけて熟す",
    ],
  },
  {
    slug: "chamaecyparis",
    name: "ヒノキ属",
    scientific_name: "Chamaecyparis",
    description:
      "東アジアと北アメリカに分布する常緑針葉樹の属。日本のヒノキとサワラは、建築材や庭木として利用される。",
    characteristics: [
      "鱗片状の葉が枝を覆う",
      "葉裏の白い気孔帯の形が種によって違う",
      "球果は小さな球形",
    ],
  },
  {
    slug: "cryptomeria",
    name: "スギ属",
    scientific_name: "Cryptomeria",
    description:
      "スギ1種だけからなる属。日本では各地に植林され、神社の大木や建築材としてもなじみ深い。",
    characteristics: [
      "葉は短い鎌状の針葉",
      "球果は丸く、鱗片の先がとげ状",
      "樹皮は赤褐色で縦に裂ける",
    ],
  },
  {
    slug: "metasequoia",
    name: "メタセコイア属",
    scientific_name: "Metasequoia",
    description:
      "現存する種がメタセコイア1種だけの属。化石で先に知られ、1940年代に中国で生きた木が確認された。",
    characteristics: [
      "葉が対生して羽状に並ぶ",
      "秋に赤褐色に色づいて落葉する",
      "球果に長い柄がある",
    ],
  },
  {
    slug: "taxodium",
    name: "ヌマスギ属",
    scientific_name: "Taxodium",
    description:
      "北アメリカからメキシコに分布する針葉樹の属。湿地に生えるラクウショウは、根元から呼吸根を出すことで知られる。",
    characteristics: [
      "葉が互い違いに並ぶ",
      "小枝ごと葉を落とす",
      "球果は丸く、熟すとばらばらになる",
    ],
  },
  {
    slug: "pinus",
    name: "マツ属",
    scientific_name: "Pinus",
    description:
      "北半球に広く分布する常緑針葉樹の属。日本では海岸のクロマツ、里山のアカマツ、高山のハイマツと、環境ごとに種が変わる。",
    characteristics: [
      "針葉が2本・3本・5本などの束になる",
      "球果の鱗片が厚い",
      "葉の束の本数が見分けの手がかりになる",
    ],
  },
  {
    slug: "abies",
    name: "モミ属",
    scientific_name: "Abies",
    description:
      "北半球の温帯から寒帯に分布する常緑針葉樹の属。日本では山地のモミやウラジロモミ、亜高山帯のシラビソなどが知られる。",
    characteristics: [
      "球果が枝の上に直立する",
      "球果は熟すと鱗片がばらばらに落ちる",
      "葉の跡が丸く残る",
    ],
  },
  {
    slug: "tsuga",
    name: "ツガ属",
    scientific_name: "Tsuga",
    description:
      "東アジアと北アメリカに分布する常緑針葉樹の属。日本には山地に生えるツガとコメツガがある。",
    characteristics: [
      "葉は短く、長さが不ぞろい",
      "葉の先が小さくくぼむ",
      "小さな球果が垂れ下がる",
    ],
  },
  {
    slug: "larix",
    name: "カラマツ属",
    scientific_name: "Larix",
    description:
      "北半球の冷涼な地域に分布する針葉樹の属。針葉樹には珍しく、秋に黄葉して葉を落とす。",
    characteristics: [
      "柔らかい針葉が短い枝に束になる",
      "落葉する",
      "球果は小さく上を向く",
    ],
  },
  {
    slug: "cedrus",
    name: "ヒマラヤスギ属",
    scientific_name: "Cedrus",
    description:
      "ヒマラヤ西部から地中海沿岸に分布する常緑針葉樹の属。レバノンスギもこの仲間で、公園樹として世界で植えられる。",
    characteristics: [
      "針葉が短い枝に束状につく",
      "大きな球果が枝の上に立つ",
      "球果は熟すと鱗片が落ちる",
    ],
  },
  {
    slug: "taraxacum",
    name: "タンポポ属",
    scientific_name: "Taraxacum",
    description:
      "北半球を中心に分布する多年草の属。日本には在来の種と、ヨーロッパ原産のセイヨウタンポポなどが生育する。",
    characteristics: [
      "花茎に葉がなく、先に頭花が1つつく",
      "切ると白い乳液が出る",
      "総苞片の形が見分けの手がかりになる",
    ],
  },
  {
    slug: "artemisia",
    name: "ヨモギ属",
    scientific_name: "Artemisia",
    description:
      "北半球に広く分布する草本や低木の属。香りの強い種が多く、食用や薬用、もぐさの材料に使われる。",
    characteristics: [
      "葉に香りがある",
      "葉裏に白い毛をもつものが多い",
      "目立たない小さな頭花が多数つく",
    ],
  },
  {
    slug: "solidago",
    name: "アキノキリンソウ属",
    scientific_name: "Solidago",
    description:
      "北アメリカを中心に分布する多年草の属。日本には在来のアキノキリンソウのほか、帰化したセイタカアワダチソウが広がる。",
    characteristics: [
      "黄色い小さな頭花が穂に集まる",
      "花の時期は夏から秋",
      "葉は細長く、互い違いにつく",
    ],
  },
  {
    slug: "erigeron",
    name: "ムカシヨモギ属",
    scientific_name: "Erigeron",
    description:
      "世界に広く分布する草本の属。日本ではハルジオンやヒメジョオンなど、北アメリカ原産の帰化植物が身近に見られる。",
    characteristics: [
      "細い舌状花が多数並ぶ",
      "総苞片がほぼ同じ長さにそろう",
      "種子に冠毛がある",
    ],
  },
  {
    slug: "helianthus",
    name: "ヒマワリ属",
    scientific_name: "Helianthus",
    description:
      "アメリカ大陸に分布する草本の属。ヒマワリのほか、塊茎を食べるキクイモを含む。",
    characteristics: [
      "大きな頭花に黄色い舌状花が並ぶ",
      "茎や葉に粗い毛がある",
      "背が高くなる種が多い",
    ],
  },
  {
    slug: "petasites",
    name: "フキ属",
    scientific_name: "Petasites",
    description:
      "北半球の温帯から寒帯に分布する多年草の属。日本ではフキの葉柄と、つぼみの「ふきのとう」が食用にされる。",
    characteristics: [
      "葉より先に花茎が出る",
      "葉は丸い腎臓形",
      "雌株と雄株に分かれる",
    ],
  },
  {
    slug: "bellis",
    name: "ヒナギク属",
    scientific_name: "Bellis",
    description:
      "ヨーロッパや地中海沿岸に分布する草本の属。ヒナギクはデージーの名で花壇に植えられる。",
    characteristics: [
      "葉が根元に集まる",
      "花茎の先に頭花が1つつく",
      "種子に冠毛がほとんどない",
    ],
  },
  {
    slug: "tagetes",
    name: "マンジュギク属",
    scientific_name: "Tagetes",
    description:
      "メキシコなどアメリカ大陸に分布する草本の属。マリーゴールドの名で花壇に使われ、根が線虫を減らす植物としても知られる。",
    characteristics: [
      "葉は羽状に裂ける",
      "葉に独特の強いにおいがある",
      "総苞が筒状に合着する",
    ],
  },
  {
    slug: "matricaria",
    name: "カミツレ属",
    scientific_name: "Matricaria",
    description:
      "ユーラシアなどに分布する草本の属。カモミールの花はハーブティーに利用される。",
    characteristics: [
      "葉が糸のように細かく裂ける",
      "花の中心が盛り上がる",
      "花にリンゴに似た香りがあるものがある",
    ],
  },
  {
    slug: "chrysanthemum",
    name: "キク属",
    scientific_name: "Chrysanthemum",
    description:
      "東アジアを中心に分布する多年草の属。日本では古くから観賞用のキクが改良され、海岸や山地には野生の仲間も生える。",
    characteristics: [
      "葉が切れ込み、香りがある",
      "秋に咲く種が多い",
      "種子に冠毛がない",
    ],
  },
  {
    slug: "cirsium",
    name: "アザミ属",
    scientific_name: "Cirsium",
    description:
      "北半球に広く分布する草本の属。日本には地域ごとに多くの種があり、種の見分けは難しい。",
    characteristics: [
      "葉の縁に鋭いとげがある",
      "花は筒状花だけからなる",
      "冠毛が羽毛状に枝分かれする",
    ],
  },
  {
    slug: "atractylodes",
    name: "オケラ属",
    scientific_name: "Atractylodes",
    description:
      "東アジアに分布する多年草の小さな属。オケラの若芽は山菜、根茎は生薬の白朮として利用される。",
    characteristics: [
      "魚の骨のような形の苞が花を包む",
      "葉は硬く、縁にとげ状の鋸歯がある",
      "花は筒状花だけからなる",
    ],
  },
  {
    slug: "anaphalis",
    name: "ヤハズハハコ属",
    scientific_name: "Anaphalis",
    description:
      "アジアと北アメリカの温帯から高山に分布する多年草の属。ヤマハハコ属とも呼ばれ、花は乾いても形が残る。",
    characteristics: [
      "全体が白い綿毛に覆われる",
      "白く乾いた総苞片が花びらのように見える",
      "雌株と雄株でほぼ分かれる",
    ],
  },
  {
    slug: "farfugium",
    name: "ツワブキ属",
    scientific_name: "Farfugium",
    description:
      "東アジアに分布する常緑多年草の小さな属。海岸近くに生えるツワブキは、日陰の庭にもよく植えられる。",
    characteristics: [
      "葉は丸く厚く、光沢がある",
      "若い葉が内側に巻く",
      "晩秋に黄色い花が咲く",
    ],
  },
  {
    slug: "sonchus",
    name: "ノゲシ属",
    scientific_name: "Sonchus",
    description:
      "ヨーロッパやアフリカを中心に分布する草本の属。日本では道ばたのノゲシとオニノゲシがよく見られる。",
    characteristics: [
      "切ると白い乳液が出る",
      "葉の基部が茎を抱く",
      "花は舌状花だけからなる",
    ],
  },
  {
    slug: "youngia",
    name: "オニタビラコ属",
    scientific_name: "Youngia",
    description:
      "アジアに分布する草本の属。日本では都市のすき間にも生えるオニタビラコが身近に見られる。",
    characteristics: [
      "根元に葉がロゼット状に広がる",
      "黄色い小さな頭花が多数つく",
      "切ると白い乳液が出る",
    ],
  },
  {
    slug: "bidens",
    name: "センダングサ属",
    scientific_name: "Bidens",
    description:
      "世界の温帯から熱帯に広く分布する草本の属。実が衣服や動物の毛について運ばれる「ひっつき虫」として知られる。",
    characteristics: [
      "実の先に逆向きのとげをもつ突起がある",
      "葉が対生するものが多い",
      "複葉や切れ込んだ葉が多い",
    ],
  },
  {
    slug: "xanthium",
    name: "オナモミ属",
    scientific_name: "Xanthium",
    description:
      "アメリカ大陸などに分布する一年草の属。日本では帰化したオオオナモミが多く、在来とされるオナモミは減っている。",
    characteristics: [
      "実がかぎ状のとげに覆われる",
      "雄花と雌花が別の頭花になる",
      "葉は大きく、ざらつく",
    ],
  },
  {
    slug: "aster",
    name: "シオン属",
    scientific_name: "Aster",
    description:
      "北半球に分布する多年草の属。日本では「野菊」と呼ばれる植物の多くを含む。",
    characteristics: [
      "淡紫〜白の舌状花が並ぶ",
      "中心の筒状花は黄色",
      "秋に咲く種が多い",
    ],
  },
  {
    slug: "eupatorium",
    name: "ヒヨドリバナ属",
    scientific_name: "Eupatorium",
    description:
      "北半球の温帯に分布する多年草の属。秋の七草のフジバカマを含み、アサギマダラなどのチョウがよく訪れる。",
    characteristics: [
      "舌状花がなく、筒状花だけが集まる",
      "雌しべの花柱が糸状に長く伸びる",
      "葉は対生が多い",
    ],
  },
  {
    slug: "ambrosia",
    name: "ブタクサ属",
    scientific_name: "Ambrosia",
    description:
      "主に北アメリカに分布する草本の属。日本に帰化したブタクサは、秋の花粉症の原因として知られる。",
    characteristics: [
      "花粉を風で飛ばす",
      "雄花の頭花が穂に並んで下を向く",
      "葉が深く裂けるものが多い",
    ],
  },
  {
    slug: "pseudognaphalium",
    name: "ハハコグサ属",
    scientific_name: "Pseudognaphalium",
    description:
      "世界の温帯から熱帯に分布する草本の属。ハハコグサは春の七草の「ごぎょう」にあたる。",
    characteristics: [
      "全体が白い綿毛に覆われる",
      "葉はへら形で柔らかい",
      "小さな黄色い頭花が茎の先に集まる",
    ],
  },
  {
    slug: "cosmos",
    name: "コスモス属",
    scientific_name: "Cosmos",
    description:
      "メキシコなどアメリカ大陸に分布する草本の属。秋の花畑を彩るコスモスのほか、黄花の種も栽培される。",
    characteristics: [
      "葉が対生し、細かく裂ける",
      "舌状花は8枚が基本",
      "茎が細長く枝分かれする",
    ],
  },
  {
    slug: "trifolium",
    name: "シャジクソウ属",
    scientific_name: "Trifolium",
    description:
      "北半球の温帯を中心に分布する草本の属。クローバーの名で知られ、牧草や緑肥として世界で栽培される。",
    characteristics: [
      "3枚の小葉をもつ",
      "小さな蝶形花が頭状に集まる",
      "豆のさやは枯れた花に包まれて目立たない",
    ],
  },
  {
    slug: "wisteria",
    name: "フジ属",
    scientific_name: "Wisteria",
    description:
      "東アジアと北アメリカに分布する落葉つる植物の属。日本にはフジとヤマフジがあり、つるの巻く向きが異なる。",
    characteristics: [
      "花が長い房になって垂れる",
      "葉は奇数羽状複葉",
      "さやは大きく、毛に覆われる",
    ],
  },
  {
    slug: "albizia",
    name: "ネムノキ属",
    scientific_name: "Albizia",
    description:
      "アジアやアフリカなどの熱帯から暖地に分布する樹木の属。ネムノキは夜に小葉を閉じることで知られる。",
    characteristics: [
      "2回羽状複葉をもつ",
      "長い雄しべが花の目立つ部分になる",
      "さやは平たい",
    ],
  },
  {
    slug: "pueraria",
    name: "クズ属",
    scientific_name: "Pueraria",
    description:
      "アジアに分布するつる植物の属。クズの根からは葛粉がとれ、花は秋の七草に数えられる。",
    characteristics: [
      "3枚の大きな小葉をもつ",
      "つるが長く伸びて木や地面を覆う",
      "さやに毛が多い",
    ],
  },
  {
    slug: "styphnolobium",
    name: "エンジュ属",
    scientific_name: "Styphnolobium",
    description:
      "東アジアと南北アメリカに分布する樹木の小さな属。エンジュは中国原産で、街路樹として植えられる。",
    characteristics: [
      "葉は奇数羽状複葉",
      "白〜淡黄色の蝶形花が咲く",
      "さやが数珠のようにくびれる",
    ],
  },
  {
    slug: "vicia",
    name: "ソラマメ属",
    scientific_name: "Vicia",
    description:
      "北半球の温帯を中心に分布する草本の属。食用のソラマメのほか、道ばたのカラスノエンドウを含む。",
    characteristics: [
      "葉は羽状複葉",
      "葉の先が巻きひげになるものが多い",
      "花は蝶形で葉のつけ根につく",
    ],
  },
  {
    slug: "acacia",
    name: "アカシア属",
    scientific_name: "Acacia",
    description:
      "オーストラリアを中心に分布する樹木の大きな属。日本では早春に黄色く咲くギンヨウアカシアなどが「ミモザ」と呼ばれる。",
    characteristics: [
      "小花が丸い球や穂に集まる",
      "多数の雄しべが目立つ",
      "羽状複葉か葉のような葉柄をもつ",
    ],
  },
  {
    slug: "astragalus",
    name: "ゲンゲ属",
    scientific_name: "Astragalus",
    description:
      "北半球の乾燥地や山地に多い、非常に大きな属。レンゲソウは田の緑肥や蜜源植物として利用されてきた。",
    characteristics: [
      "葉は羽状複葉",
      "花は蝶形で、頭状や穂状に集まる",
      "さやの中が仕切られるものが多い",
    ],
  },
  {
    slug: "lespedeza",
    name: "ハギ属",
    scientific_name: "Lespedeza",
    description:
      "東アジアと北アメリカなどに分布する低木や多年草の属。秋の七草の「萩」として古くから歌に詠まれてきた。",
    characteristics: [
      "3枚の小葉をもつ",
      "花は小さな蝶形",
      "さやに種子が1つだけ入る",
    ],
  },
  {
    slug: "robinia",
    name: "ハリエンジュ属",
    scientific_name: "Robinia",
    description:
      "北アメリカに分布する落葉樹の属。ニセアカシアは蜜源や緑化に使われる一方、野生化して広がっている。",
    characteristics: [
      "葉のつけ根に1対のとげをもつものが多い",
      "蝶形花が房になって垂れる",
      "さやは平たい",
    ],
  },
  {
    slug: "cercis",
    name: "ハナズオウ属",
    scientific_name: "Cercis",
    description:
      "東アジア、地中海沿岸、北アメリカに分布する落葉樹の属。葉が出る前に、枝が紅紫色の花で埋まる。",
    characteristics: [
      "葉はハート形の単葉",
      "花が枝や幹に直接つく",
      "さやは平たい",
    ],
  },
  {
    slug: "lotus",
    name: "ミヤコグサ属",
    scientific_name: "Lotus",
    description:
      "ユーラシアやアフリカなどに分布する草本の属。日本では草地や海岸に黄色い花を咲かせるミヤコグサが身近。",
    characteristics: [
      "小葉は5枚で、下の2枚が托葉のように見える",
      "花は蝶形で茎の先に集まる",
      "さやは細長い円柱形",
    ],
  },
  {
    slug: "hylodesmum",
    name: "ヌスビトハギ属",
    scientific_name: "Hylodesmum",
    description:
      "アジアを中心に分布する多年草の属。実の表面にかぎ状の毛があり、衣服や動物について運ばれる。",
    characteristics: [
      "3枚の小葉をもつものが多い",
      "小さな淡紅色の花が細長い穂につく",
      "さやが節でくびれて分かれる",
    ],
  },
  {
    slug: "erythrina",
    name: "デイゴ属",
    scientific_name: "Erythrina",
    description:
      "世界の熱帯から亜熱帯に分布する樹木や低木の属。デイゴは沖縄県の県花として知られる。",
    characteristics: [
      "葉は3枚の小葉からなる",
      "枝にとげがある",
      "赤い花が鳥を引き寄せる種が多い",
    ],
  },
  {
    slug: "cytisus",
    name: "エニシダ属",
    scientific_name: "Cytisus",
    description:
      "ヨーロッパや地中海沿岸などに分布する低木の属。エニシダは庭木として植えられる。有毒成分を含む種がある。",
    characteristics: [
      "枝が緑色で細長い",
      "葉が小さい",
      "黄色などの蝶形花が枝に多数つく",
    ],
  },
  {
    slug: "viola",
    name: "スミレ属",
    scientific_name: "Viola",
    description:
      "世界の温帯に広く分布する草本を中心とした属。日本は種類が多く、人家近くから高山まで多くの種が生育する。",
    characteristics: [
      "花びらは5枚で、下の1枚の後ろに距がある",
      "花後に開かない閉鎖花をつける種が多い",
      "実が3つに裂けて種子を飛ばす",
    ],
  },
  {
    slug: "commelina",
    name: "ツユクサ属",
    scientific_name: "Commelina",
    description:
      "世界の熱帯から温帯に分布する草本の属。日本のツユクサは、花の青い汁が友禅染の下絵に使われるオオボウシバナのもとになった。",
    characteristics: [
      "花が折りたたまれた苞から出る",
      "花は1日でしぼむ",
      "葉の基部が鞘になって茎を包む",
    ],
  },
  {
    slug: "pollia",
    name: "ヤブミョウガ属",
    scientific_name: "Pollia",
    description:
      "アジアやアフリカなどの暖地に分布する多年草の属。日本では林の下に生えるヤブミョウガが知られる。",
    characteristics: [
      "大きな葉が茎の途中に集まる",
      "白い小花が段になって咲く",
      "実は青藍色で熟しても裂けない",
    ],
  },
  {
    slug: "tradescantia",
    name: "ムラサキツユクサ属",
    scientific_name: "Tradescantia",
    description:
      "アメリカ大陸に分布する多年草の属。観賞用に栽培され、雄しべの毛は細胞の観察教材にも使われる。",
    characteristics: [
      "同じ大きさの花びらが3枚ある",
      "雄しべに長い毛がある種が多い",
      "花は1日でしぼむ",
    ],
  },
  {
    slug: "magnolia",
    name: "モクレン属",
    scientific_name: "Magnolia",
    description:
      "アジアとアメリカに分布する樹木の属。コブシやホオノキのほか、常緑で大きな白花をつけるタイサンボクも含む。",
    characteristics: [
      "花が大きく、枝先に1つずつ咲く",
      "多数の雄しべと雌しべがらせん状に並ぶ",
      "枝に托葉の輪状の跡が残る",
    ],
  },
  {
    slug: "liriodendron",
    name: "ユリノキ属",
    scientific_name: "Liriodendron",
    description:
      "北アメリカと中国に1種ずつが分布する落葉高木の属。葉の形から「半纏木」とも呼ばれる。",
    characteristics: [
      "葉の先が切り落としたような形になる",
      "チューリップに似た花が咲く",
      "翼のある実が集まってつく",
    ],
  },
  {
    slug: "camellia",
    name: "ツバキ属",
    scientific_name: "Camellia",
    description:
      "東アジアから東南アジアに分布する常緑樹の属。観賞用のツバキやサザンカのほか、茶をとるチャノキを含む。",
    characteristics: [
      "葉が厚く光沢がある",
      "多数の雄しべがある",
      "実が裂けて大きな種子が出る",
    ],
  },
  {
    slug: "cleyera",
    name: "サカキ属",
    scientific_name: "Cleyera",
    description:
      "東アジアから中央アメリカなどに分布する常緑樹の属。サカキの枝は神事に使われる。サカキ科（モッコク科）に分ける分類が現在は一般的。",
    characteristics: [
      "葉の縁に鋸歯がないものが多い",
      "冬芽が鎌のように曲がる",
      "花が葉のつけ根から下向きにつく",
    ],
  },
  {
    slug: "stewartia",
    name: "ナツツバキ属",
    scientific_name: "Stewartia",
    description:
      "東アジアと北アメリカに分布する樹木の属。ナツツバキは「シャラノキ」の名で寺の庭などに植えられる。",
    characteristics: [
      "ツバキに似た白い花が初夏に咲く",
      "樹皮がはがれてまだら模様になる",
      "実は5つに裂ける",
    ],
  },
  {
    slug: "hydrangea",
    name: "アジサイ属",
    scientific_name: "Hydrangea",
    description:
      "アジアとアメリカに分布する低木やつる植物の属。日本のガクアジサイから生まれた園芸品種は、世界で親しまれている。",
    characteristics: [
      "花びらのように見える萼をもつ装飾花がある",
      "葉が対生するものが多い",
      "実は小さな蒴果になる",
    ],
  },
  {
    slug: "deutzia",
    name: "ウツギ属",
    scientific_name: "Deutzia",
    description:
      "アジアと中央アメリカに分布する低木の属。初夏に咲くウツギは「卯の花」と呼ばれる。",
    characteristics: [
      "枝の中が空洞になるものが多い",
      "葉が対生し、星形の毛でざらつく",
      "花は5弁で白いものが多い",
    ],
  },
  {
    slug: "lamium",
    name: "オドリコソウ属",
    scientific_name: "Lamium",
    description:
      "ユーラシアと北アフリカに分布する草本の属。春の道ばたで見かけるホトケノザやヒメオドリコソウを含む。",
    characteristics: [
      "茎の断面が四角い",
      "花は唇形で葉のつけ根に輪になってつく",
      "上唇がかぶとのようにふくらむ",
    ],
  },
  {
    slug: "callicarpa",
    name: "ムラサキシキブ属",
    scientific_name: "Callicarpa",
    description:
      "アジアやアメリカなどの暖地に多い低木の属。秋に紫色に熟す実が観賞される。",
    characteristics: [
      "葉が対生する",
      "淡紫色の小花が葉のつけ根に集まる",
      "実は紫色で小さな球形",
    ],
  },
  {
    slug: "clerodendrum",
    name: "クサギ属",
    scientific_name: "Clerodendrum",
    description:
      "アジアやアフリカの熱帯から暖地に多い樹木の属。クサギは葉に強いにおいがあり、実は染料に使われる。",
    characteristics: [
      "葉が対生する",
      "花の筒が細長く、雄しべが外へ長く突き出る",
      "萼が実のころまで残って色づくものがある",
    ],
  },
  {
    slug: "glechoma",
    name: "カキドオシ属",
    scientific_name: "Glechoma",
    description:
      "ユーラシアに分布する多年草の小さな属。茎を長くはわせて広がり、葉に香りがある。",
    characteristics: [
      "丸い腎臓形の葉が対生する",
      "花は淡紫色の唇形",
      "花後に茎がつるになって伸びる",
    ],
  },
  {
    slug: "ajuga",
    name: "キランソウ属",
    scientific_name: "Ajuga",
    description:
      "ユーラシアなどに分布する草本の属。日本のキランソウのほか、園芸用のセイヨウキランソウ（アジュガ）が植えられる。",
    characteristics: [
      "花の上唇がごく小さい",
      "下唇が大きく3つに裂ける",
      "葉が対生する",
    ],
  },
  {
    slug: "perilla",
    name: "シソ属",
    scientific_name: "Perilla",
    description:
      "アジアに分布する一年草の小さな属。日本ではシソを薬味に、変種のエゴマを油の原料に使う。",
    characteristics: [
      "茎の断面が四角い",
      "葉に強い香りがある",
      "小さな花が穂に並ぶ",
    ],
  },
  {
    slug: "prunella",
    name: "ウツボグサ属",
    scientific_name: "Prunella",
    description:
      "北半球の温帯に分布する多年草の属。ウツボグサの枯れた花穂は「夏枯草」と呼ばれ、生薬に使われる。",
    characteristics: [
      "花が茎の先の短い穂に密集する",
      "花は紫色の唇形が多い",
      "花後も苞や萼が残る",
    ],
  },
  {
    slug: "taxus",
    name: "イチイ属",
    scientific_name: "Taxus",
    description:
      "北半球の温帯に分布する常緑針葉樹の属。木材は細工物に使われるが、赤い仮種皮を除くほぼ全体が有毒。",
    characteristics: [
      "葉は平たい線形",
      "赤く柔らかい仮種皮が種子を包む",
      "雌株と雄株に分かれる",
    ],
  },
  {
    slug: "torreya",
    name: "カヤ属",
    scientific_name: "Torreya",
    description:
      "東アジアと北アメリカに離れて分布する常緑針葉樹の属。日本のカヤは碁盤の材として知られ、種子は食用にもなる。",
    characteristics: [
      "葉の先が針のように鋭い",
      "種子全体が緑色の仮種皮に包まれる",
      "葉裏に2本の気孔帯がある",
    ],
  },
  {
    slug: "dicentra",
    name: "コマクサ属",
    scientific_name: "Dicentra",
    description:
      "東アジアと北アメリカに分布する多年草の属。日本では高山の砂礫地に咲くコマクサが「高山植物の女王」と呼ばれる。",
    characteristics: [
      "外側の花びらの基部がふくらむ",
      "葉が細かく裂ける",
      "花が下向きに咲く",
    ],
  },
  {
    slug: "chelidonium",
    name: "クサノオウ属",
    scientific_name: "Chelidonium",
    description:
      "ユーラシアに分布するクサノオウを代表とする小さな属。薬草として知られたが、有毒なので口にしてはいけない。",
    characteristics: [
      "切ると黄橙色の乳液が出る",
      "黄色い4弁花が咲く",
      "葉が羽状に裂ける",
    ],
  },
  {
    slug: "papaver",
    name: "ケシ属",
    scientific_name: "Papaver",
    description:
      "北半球の温帯を中心に分布する草本の属。ヒナゲシなどが観賞用に植えられる一方、ケシなど栽培が法律で禁じられた種もある。",
    characteristics: [
      "つぼみが下を向くものが多い",
      "薄い花びらが4枚ある",
      "実の上部に放射状の柱頭が残る",
    ],
  },
  {
    slug: "corydalis",
    name: "キケマン属",
    scientific_name: "Corydalis",
    description:
      "北半球の温帯に分布する草本の属。春の林や道ばたに咲く種が多く、有毒成分を含むものが多い。",
    characteristics: [
      "花は細長い筒形で、後ろに距がある",
      "葉が細かく分かれる",
      "実がさや状になる",
    ],
  },
  {
    slug: "macleaya",
    name: "タケニグサ属",
    scientific_name: "Macleaya",
    description:
      "東アジアに分布する大型多年草の小さな属。荒れ地にいち早く生え、草丈は2mほどになる。全体が有毒。",
    characteristics: [
      "茎が中空で白い粉を帯びる",
      "切ると黄橙色の乳液が出る",
      "花に花びらがない",
    ],
  },
  {
    slug: "gentiana",
    name: "リンドウ属",
    scientific_name: "Gentiana",
    description:
      "世界の温帯から高山に分布する草本の属。秋に青い花を咲かせるものが多く、根を胃腸薬の原料にする種もある。",
    characteristics: [
      "花は筒形〜鐘形で上を向く",
      "裂片の間に小さな副片がある",
      "葉が対生する",
    ],
  },
  {
    slug: "swertia",
    name: "センブリ属",
    scientific_name: "Swertia",
    description:
      "アジアやアフリカの山地などに分布する草本の属。センブリは強い苦味があり、胃腸薬として利用されてきた。",
    characteristics: [
      "花が深く裂けて平らに開く",
      "花びらに蜜腺がある",
      "葉が対生する",
    ],
  },
  {
    slug: "houttuynia",
    name: "ドクダミ属",
    scientific_name: "Houttuynia",
    description:
      "東アジアから東南アジアに分布する多年草の小さな属。ドクダミは「十薬」の名で民間薬に使われてきた。",
    characteristics: [
      "白い花びらに見えるのは総苞片",
      "葉はハート形",
      "全体に強いにおいがある",
    ],
  },
  {
    slug: "saururus",
    name: "ハンゲショウ属",
    scientific_name: "Saururus",
    description:
      "東アジアと北アメリカに分布する多年草の小さな属。湿地に生え、花のころに葉の一部が白くなるハンゲショウが知られる。",
    characteristics: [
      "水辺や湿地に生える",
      "花びらのない小花が細長い穂につく",
      "葉はハート形の基部をもつ",
    ],
  },
  {
    slug: "miscanthus",
    name: "ススキ属",
    scientific_name: "Miscanthus",
    description:
      "アジアを中心に分布する大型多年草の属。ススキは茅葺き屋根の材料に使われ、水辺には近縁のオギが生える。",
    characteristics: [
      "穂が多数の枝に分かれて広がる",
      "小穂に白い毛がある",
      "葉の縁が鋭くざらつく",
    ],
  },
  {
    slug: "setaria",
    name: "エノコログサ属",
    scientific_name: "Setaria",
    description:
      "世界の熱帯から温帯に分布する草本の属。「ねこじゃらし」と呼ばれるエノコログサのほか、穀物のアワを含む。",
    characteristics: [
      "円柱形の穂をつける",
      "小穂の根元に長い剛毛がある",
      "剛毛は小穂が落ちても残る",
    ],
  },
  {
    slug: "poa",
    name: "イチゴツナギ属",
    scientific_name: "Poa",
    description:
      "世界の温帯から寒帯に広く分布する草本の大きな属。芝生や牧草に使われるケンタッキーブルーグラスもこの仲間。",
    characteristics: [
      "小穂に芒がない",
      "葉の先が舟形になる",
      "穂が円錐状に広がるものが多い",
    ],
  },
  {
    slug: "digitaria",
    name: "メヒシバ属",
    scientific_name: "Digitaria",
    description:
      "世界の熱帯から温帯に分布する草本の属。日本ではメヒシバが夏の畑や庭の代表的な雑草になっている。",
    characteristics: [
      "細い穂が手のひら状に広がる",
      "小穂が軸の片側に並ぶ",
      "茎が地面をはって節から根を出すものが多い",
    ],
  },
  {
    slug: "eleusine",
    name: "オヒシバ属",
    scientific_name: "Eleusine",
    description:
      "アフリカを中心に分布する草本の小さな属。雑草のオヒシバのほか、穀物のシコクビエを含む。",
    characteristics: [
      "太めの穂が手のひら状につく",
      "小穂が2列に密に並ぶ",
      "茎が平たく丈夫",
    ],
  },
  {
    slug: "imperata",
    name: "チガヤ属",
    scientific_name: "Imperata",
    description:
      "世界の熱帯から暖温帯に分布する多年草の属。チガヤは地下茎で広がり、土手や草地に群生する。",
    characteristics: [
      "穂が白い絹毛に覆われる",
      "穂は円柱形",
      "長い地下茎で群生する",
    ],
  },
  {
    slug: "phragmites",
    name: "ヨシ属",
    scientific_name: "Phragmites",
    description:
      "世界の水辺に広く分布する大型多年草の属。大きな群落が水鳥や魚のすみかになり、茎はよしずに使われる。",
    characteristics: [
      "茎が中空で節がある",
      "大きな円錐形の穂をつける",
      "地下茎などで広がって密生する",
    ],
  },
  {
    slug: "erythronium",
    name: "カタクリ属",
    scientific_name: "Erythronium",
    description:
      "北半球の温帯に分布する球根植物の属。日本ではカタクリが早春の林に咲き、昔は鱗茎から片栗粉をとった。",
    characteristics: [
      "花が下を向き、花びらが反り返る",
      "葉は2枚が基本",
      "春のうちに地上部が枯れる",
    ],
  },
  {
    slug: "lilium",
    name: "ユリ属",
    scientific_name: "Lilium",
    description:
      "北半球の温帯に分布する球根植物の属。日本にはヤマユリやテッポウユリなどの美しい種が自生し、園芸品種の親にもなった。",
    characteristics: [
      "花被片が6枚ある",
      "鱗茎に薄い皮がなく、鱗片が重なる",
      "葉が茎に多数つく",
    ],
  },
  {
    slug: "cardiocrinum",
    name: "ウバユリ属",
    scientific_name: "Cardiocrinum",
    description:
      "東アジアからヒマラヤに分布する多年草の小さな属。花が咲いて実をつけた株は枯れ、わきの小さな鱗茎が残る。",
    characteristics: [
      "葉は幅広いハート形で、網目状の脈がある",
      "花は筒形で横向きに咲く",
      "長い茎の上部に花が集まる",
    ],
  },
  {
    slug: "tulipa",
    name: "チューリップ属",
    scientific_name: "Tulipa",
    description:
      "中央アジアを中心にユーラシアと北アフリカに分布する球根植物の属。数多くの園芸品種があり、春の花壇を代表する。",
    characteristics: [
      "花被片が6枚ある",
      "茎の先に花が1つつくものが多い",
      "鱗茎が薄い皮に包まれる",
    ],
  },
  {
    slug: "tricyrtis",
    name: "ホトトギス属",
    scientific_name: "Tricyrtis",
    description:
      "東アジアに分布する多年草の属。日本に固有の種が多く、花の斑点を鳥のホトトギスの胸の模様に見立てた。",
    characteristics: [
      "花に斑点があるものが多い",
      "花柱が3つに分かれ、さらに二又になる",
      "葉の基部が茎を抱くものが多い",
    ],
  },
  {
    slug: "plantago",
    name: "オオバコ属",
    scientific_name: "Plantago",
    description:
      "世界に広く分布する草本の属。オオバコは踏みつけに強く、濡れると粘る種子が靴などについて運ばれる。",
    characteristics: [
      "葉が根元に集まる",
      "小さな花が細長い穂につく",
      "葉脈が平行に並んで見える",
    ],
  },
  {
    slug: "veronica",
    name: "クワガタソウ属",
    scientific_name: "Veronica",
    description:
      "北半球の温帯を中心に分布する草本の属。道ばたのオオイヌノフグリから山の種まで含む。",
    characteristics: [
      "花が4つに裂け、下の1つがやや小さい",
      "雄しべは2本",
      "実は平たく、先がくぼむものが多い",
    ],
  },
  {
    slug: "cornus",
    name: "ミズキ属",
    scientific_name: "Cornus",
    description:
      "北半球の温帯に多い樹木を中心とした属。街路樹のハナミズキや山地のヤマボウシのほか、草のように小さいゴゼンタチバナも含む。",
    characteristics: [
      "葉脈が弓なりに葉先へ向かう",
      "花びらは4枚",
      "花びらのような総苞片をもつ種がある",
    ],
  },
  {
    slug: "anemone",
    name: "イチリンソウ属",
    scientific_name: "Anemone",
    description:
      "北半球の温帯を中心に分布する多年草の属。日本では春の林床を彩るニリンソウなどが知られる。有毒な種が多い。",
    characteristics: [
      "花びらに見えるのは萼片",
      "茎の途中に葉が輪になってつく",
      "多数の雄しべと雌しべがある",
    ],
  },
  {
    slug: "ranunculus",
    name: "キンポウゲ属",
    scientific_name: "Ranunculus",
    description:
      "世界の温帯から寒帯に広く分布する草本の大きな属。湿った草地から高山まで生育し、有毒な種が多い。",
    characteristics: [
      "光沢のある黄色い花が多い",
      "花びらの根元に蜜腺がある",
      "実が球状に集まる",
    ],
  },
  {
    slug: "adonis",
    name: "フクジュソウ属",
    scientific_name: "Adonis",
    description:
      "ユーラシアの温帯に分布する草本の属。フクジュソウは正月飾りの花として親しまれるが、全体に強い毒がある。",
    characteristics: [
      "花びらが多数ある",
      "葉が細かく裂ける",
      "花が日光を受けて開く",
    ],
  },
  {
    slug: "glaucidium",
    name: "シラネアオイ属",
    scientific_name: "Glaucidium",
    description:
      "日本固有のシラネアオイ1種だけからなる属。本州中部以北から北海道の山地に生え、大きな淡紫色の花を咲かせる。",
    characteristics: [
      "花びらに見える萼片が4枚ある",
      "手のひら状に裂けた大きな葉をもつ",
      "茎の先に花が1つ咲く",
    ],
  },
  {
    slug: "hepatica",
    name: "ミスミソウ属",
    scientific_name: "Hepatica",
    description:
      "北半球の温帯に分布する多年草の小さな属。日本では「雪割草」と呼ばれ、早春の山野草として人気がある。イチリンソウ属に含める分類もある。",
    characteristics: [
      "葉が3つに裂ける",
      "花のすぐ下に萼のような3枚の苞がある",
      "花の色や形の変化が多い",
    ],
  },
  {
    slug: "eranthis",
    name: "セツブンソウ属",
    scientific_name: "Eranthis",
    description:
      "ユーラシアに分布する球根植物の小さな属。節分のころに咲くセツブンソウは日本に固有。",
    characteristics: [
      "花の下に細かく裂けた苞がつく",
      "花びらに見えるのは萼片",
      "地下に丸い塊茎がある",
    ],
  },
  {
    slug: "thalictrum",
    name: "カラマツソウ属",
    scientific_name: "Thalictrum",
    description:
      "北半球の温帯から高山に多い多年草の属。放射状に広がる白い雄しべを、カラマツの葉に見立てた名。",
    characteristics: [
      "花びらがない",
      "多数の雄しべが目立つ",
      "葉が細かい小葉に分かれる",
    ],
  },
  {
    slug: "clematis",
    name: "センニンソウ属",
    scientific_name: "Clematis",
    description:
      "世界の温帯に広く分布する、つる植物を中心とした属。園芸ではクレマチスの名で多くの品種が栽培される。有毒な種が多い。",
    characteristics: [
      "葉が対生する",
      "花びらに見えるのは萼片",
      "実に羽毛状の長い尾がつくものが多い",
    ],
  },
  {
    slug: "aconitum",
    name: "トリカブト属",
    scientific_name: "Aconitum",
    description:
      "北半球の温帯に分布する多年草の属。根を中心に猛毒を含み、若葉を山菜と間違える事故が起きている。",
    characteristics: [
      "兜のような形の萼片がある",
      "葉が手のひら状に深く裂ける",
      "塊根をもつ種が多い",
    ],
  },
  {
    slug: "heloniopsis",
    name: "ショウジョウバカマ属",
    scientific_name: "Heloniopsis",
    description:
      "東アジアに分布する多年草の小さな属。ショウジョウバカマは、低地の湿った斜面から高山まで生育する。",
    characteristics: [
      "葉が根元にロゼット状に広がる",
      "花が茎の先に数個集まる",
      "花後も花被片が残る",
    ],
  },
  {
    slug: "trillium",
    name: "エンレイソウ属",
    scientific_name: "Trillium",
    description:
      "東アジアと北アメリカに分布する多年草の属。日本ではオオバナノエンレイソウの群落が北海道で知られる。",
    characteristics: [
      "葉が茎の先に3枚輪生する",
      "花の各部分が3の倍数になる",
      "茎の先に花が1つ咲く",
    ],
  },
  {
    slug: "hosta",
    name: "ギボウシ属",
    scientific_name: "Hosta",
    description:
      "東アジアに分布する多年草の属。日本に種類が多く、日陰に強い葉物として世界の庭で栽培される。",
    characteristics: [
      "葉が根元に集まり、葉脈がくっきりする",
      "花は筒形〜漏斗形",
      "花は1日でしぼむ",
    ],
  },
  {
    slug: "convallaria",
    name: "スズラン属",
    scientific_name: "Convallaria",
    description:
      "北半球の温帯に分布する多年草の属。花の香りが好まれるが、全体に強い毒を含む。",
    characteristics: [
      "葉が根元から2〜3枚立つ",
      "鐘形の花が片側に並んで下を向く",
      "実は赤く熟す",
    ],
  },
  {
    slug: "disporum",
    name: "チゴユリ属",
    scientific_name: "Disporum",
    description:
      "アジアの温帯から熱帯に分布する多年草の属。林の下に小さな白花を咲かせるチゴユリなどを含む。APG分類ではイヌサフラン科に置かれる。",
    characteristics: [
      "茎の先に花が1個から数個つく",
      "花は下や横を向く",
      "実は黒く熟す",
    ],
  },
  {
    slug: "muscari",
    name: "ムスカリ属",
    scientific_name: "Muscari",
    description:
      "地中海沿岸から西アジアに分布する球根植物の属。春の花壇や鉢植えに使われる。",
    characteristics: [
      "つぼ形の小花がブドウの房のように集まる",
      "葉が細長く、根元から出る",
      "花の色は青紫が多い",
    ],
  },
  {
    slug: "maianthemum",
    name: "マイヅルソウ属",
    scientific_name: "Maianthemum",
    description:
      "北半球の温帯に多い多年草の属。針葉樹林の下に群生するマイヅルソウのほか、若芽を食べるユキザサを含む。",
    characteristics: [
      "茎の先に白い小花が集まるものが多い",
      "葉が茎に互い違いにつく",
      "実は赤く熟すものが多い",
    ],
  },
  {
    slug: "liriope",
    name: "ヤブラン属",
    scientific_name: "Liriope",
    description:
      "東アジアに分布する常緑多年草の小さな属。日陰に強く、斑入り品種が庭の縁取りに使われる。",
    characteristics: [
      "葉が細長く株立ちになる",
      "花が上〜横向きに穂につく",
      "黒い種子が露出する",
    ],
  },
  {
    slug: "ophiopogon",
    name: "ジャノヒゲ属",
    scientific_name: "Ophiopogon",
    description:
      "アジアに分布する常緑多年草の属。ジャノヒゲは「リュウノヒゲ」とも呼ばれ、庭の下草に使われる。",
    characteristics: [
      "葉が細長く株立ちになる",
      "花が下向きに咲く",
      "青い種子が露出するものが多い",
    ],
  },
  {
    slug: "polygonatum",
    name: "アマドコロ属",
    scientific_name: "Polygonatum",
    description:
      "北半球の温帯に分布する多年草の属。日本のアマドコロやナルコユリは、若芽や地下茎が利用されてきた。",
    characteristics: [
      "茎が弓なりに傾く",
      "筒形の花が葉のつけ根から垂れる",
      "太い地下茎が横にはう",
    ],
  },
  {
    slug: "cercidiphyllum",
    name: "カツラ属",
    scientific_name: "Cercidiphyllum",
    description:
      "東アジアに分布する落葉高木の属で、カツラとヒロハカツラの2種からなる。黄葉のころ、落ち葉が甘い香りを放つ。",
    characteristics: [
      "葉は丸いハート形で対生する",
      "花に花びらがない",
      "雌株と雄株に分かれる",
    ],
  },
  {
    slug: "platanus",
    name: "スズカケノキ属",
    scientific_name: "Platanus",
    description:
      "北アメリカからヨーロッパ南東部、アジアに分布する落葉高木の属。プラタナスの名で世界の街路樹に使われる。",
    characteristics: [
      "樹皮がはがれてまだら模様になる",
      "葉が手のひら状に裂ける",
      "球形の実が垂れ下がる",
    ],
  },
  {
    slug: "salix",
    name: "ヤナギ属",
    scientific_name: "Salix",
    description:
      "北半球の温帯から寒帯に多い樹木の大きな属。川辺の林をつくり、種どうしの雑種も多い。",
    characteristics: [
      "雌株と雄株に分かれる",
      "花が穂（尾状花序）になる",
      "種子に綿毛がつく",
    ],
  },
  {
    slug: "ternstroemia",
    name: "モッコク属",
    scientific_name: "Ternstroemia",
    description:
      "世界の熱帯から亜熱帯に分布する常緑樹の属。日本のモッコクは、樹形が整う庭木として重んじられてきた。",
    characteristics: [
      "葉が枝先に集まる",
      "葉は厚く、鋸歯がない",
      "実が裂けて赤い種子が出る",
    ],
  },
  {
    slug: "eurya",
    name: "ヒサカキ属",
    scientific_name: "Eurya",
    description:
      "アジアから太平洋の島々に分布する常緑樹の属。ヒサカキは関東などで、サカキの代わりに神事に使われる。",
    characteristics: [
      "雌株と雄株に分かれるものが多い",
      "小さな花が枝の下側に並ぶ",
      "実は黒紫色の小さな球形",
    ],
  },
  {
    slug: "osmanthus",
    name: "モクセイ属",
    scientific_name: "Osmanthus",
    description:
      "東アジアを中心に分布する常緑樹の属。秋に香るキンモクセイや、葉にとげのあるヒイラギを含む。",
    characteristics: [
      "葉が対生する",
      "小さな4裂の花が葉のつけ根に集まる",
      "花に香りがある種が多い",
    ],
  },
  {
    slug: "ligustrum",
    name: "イボタノキ属",
    scientific_name: "Ligustrum",
    description:
      "アジアやヨーロッパなどに分布する樹木の属。刈り込みに強く、生垣に使われる種が多い。",
    characteristics: [
      "葉が対生し、鋸歯がない",
      "白い4裂の小花が枝先に集まる",
      "実は黒紫色に熟す",
    ],
  },
  {
    slug: "jasminum",
    name: "ソケイ属",
    scientific_name: "Jasminum",
    description:
      "アジアやアフリカなどの熱帯から温帯に分布する低木やつる植物の属。ジャスミンの名で知られ、花を香料や茶に使う種がある。",
    characteristics: [
      "花の筒が細く、先が4〜9つほどに裂ける",
      "葉は複葉が多い",
      "枝が長く伸びる",
    ],
  },
  {
    slug: "forsythia",
    name: "レンギョウ属",
    scientific_name: "Forsythia",
    description:
      "東アジアとヨーロッパ南東部に分布する落葉低木の属。早春に枝を埋める黄色い花が庭や公園に植えられる。",
    characteristics: [
      "葉より先に花が咲く",
      "花が深く4つに裂ける",
      "葉が対生する",
    ],
  },
  {
    slug: "fraxinus",
    name: "トネリコ属",
    scientific_name: "Fraxinus",
    description:
      "北半球の温帯を中心に分布する樹木の属。材に粘りがあり、アオダモは野球のバットに使われてきた。",
    characteristics: [
      "葉は対生する羽状複葉",
      "実に細長い翼がある",
      "小花が円錐状に集まる",
    ],
  },
  {
    slug: "syringa",
    name: "ハシドイ属",
    scientific_name: "Syringa",
    description:
      "アジアとヨーロッパ南東部に分布する落葉樹の属。ライラックは寒い地方の庭木として親しまれ、香水にも使われる。",
    characteristics: [
      "葉が対生する",
      "花の筒が細長く、先が4つに裂ける",
      "花が大きな房になり、香る",
    ],
  },
  {
    slug: "viburnum",
    name: "ガマズミ属",
    scientific_name: "Viburnum",
    description:
      "北半球の温帯を中心に分布する低木の属。里山のガマズミや、防火樹として植えられるサンゴジュを含む。",
    characteristics: [
      "葉が対生する",
      "白い小花が平たく集まるものが多い",
      "実は赤や黒に熟し、種子が1つ入る",
    ],
  },
  {
    slug: "sambucus",
    name: "ニワトコ属",
    scientific_name: "Sambucus",
    description:
      "世界の温帯などに分布する低木や多年草の属。ヨーロッパの種はエルダーと呼ばれ、花が飲み物に使われる。生の葉や実に有毒成分を含む種がある。",
    characteristics: [
      "葉は対生する羽状複葉",
      "多数の小花が集まる",
      "枝の中心に太い髄がある",
    ],
  },
  {
    slug: "capsella",
    name: "ナズナ属",
    scientific_name: "Capsella",
    description:
      "ユーラシアに分布する草本の小さな属。ナズナは春の七草の一つで、「ぺんぺん草」とも呼ばれる。",
    characteristics: [
      "実が三角形〜ハート形になる",
      "白い4弁の小花が咲く",
      "葉がロゼット状に広がる",
    ],
  },
  {
    slug: "brassica",
    name: "アブラナ属",
    scientific_name: "Brassica",
    description:
      "ユーラシアと地中海沿岸に分布する草本の属。キャベツ、ハクサイ、カブなど重要な野菜を多く含む。",
    characteristics: [
      "黄色い4弁花が十字形に開く",
      "細長いさやをつける",
      "さやの先がくちばし状にとがる",
    ],
  },
  {
    slug: "cardamine",
    name: "タネツケバナ属",
    scientific_name: "Cardamine",
    description:
      "世界の温帯に広く分布する草本の属。田や水辺に生える種が多く、若葉を食べるものもある。",
    characteristics: [
      "白〜淡紫の4弁花が咲く",
      "葉は羽状に分かれるものが多い",
      "熟したさやがはじけて種子を飛ばす",
    ],
  },
  {
    slug: "raphanus",
    name: "ダイコン属",
    scientific_name: "Raphanus",
    description:
      "ヨーロッパから地中海沿岸に分布する草本の小さな属。野菜のダイコンと、海岸に生えるハマダイコンが身近。",
    characteristics: [
      "白〜紅紫色の4弁花に脈が目立つ",
      "実は熟しても縦に裂けない",
      "葉が羽状に裂けてざらつく",
    ],
  },
  {
    slug: "hydrocotyle",
    name: "チドメグサ属",
    scientific_name: "Hydrocotyle",
    description:
      "世界の熱帯から温帯に分布する小さな草本の属。葉を血止めに使ったことが和名の由来。現在はウコギ科に入れる分類が一般的。",
    characteristics: [
      "茎が地面をはい、節から根を出す",
      "葉は丸く、浅く裂ける",
      "小花が球状に集まる",
    ],
  },
  {
    slug: "oenanthe",
    name: "セリ属",
    scientific_name: "Oenanthe",
    description:
      "北半球などの湿地に分布する草本の属。日本のセリは食用だが、海外には猛毒の種もある。",
    characteristics: [
      "水辺や湿地に生える",
      "葉が羽状に分かれる",
      "白い小花が傘状に集まる",
    ],
  },
  {
    slug: "torilis",
    name: "ヤブジラミ属",
    scientific_name: "Torilis",
    description:
      "ユーラシアとアフリカに分布する草本の属。実が衣服や動物の毛について運ばれる。",
    characteristics: [
      "実にかぎ状の毛がある",
      "葉が細かく裂ける",
      "白い小花が傘状に集まる",
    ],
  },
  {
    slug: "stellaria",
    name: "ハコベ属",
    scientific_name: "Stellaria",
    description:
      "世界の温帯を中心に分布する草本の属。春の七草の「はこべら」にあたるハコベの仲間を含む。",
    characteristics: [
      "白い5枚の花びらが深く2つに裂ける",
      "葉が対生する",
      "茎が細くやわらかい",
    ],
  },
  {
    slug: "dianthus",
    name: "ナデシコ属",
    scientific_name: "Dianthus",
    description:
      "ユーラシアを中心に分布する草本の属。カーネーションや、秋の七草に数えられるカワラナデシコを含む。",
    characteristics: [
      "花びらの先が切れ込む",
      "萼が筒形になる",
      "細長い葉が対生する",
    ],
  },
  {
    slug: "pseudostellaria",
    name: "ワチガイソウ属",
    scientific_name: "Pseudostellaria",
    description:
      "アジアを中心に分布する多年草の属。明るい林の中に小さな白花を咲かせるワダソウなどを含む。",
    characteristics: [
      "根が紡錘形に太る",
      "茎の上部に開く花、下部に閉鎖花をつける",
      "葉が対生する",
    ],
  },
  {
    slug: "cerastium",
    name: "ミミナグサ属",
    scientific_name: "Cerastium",
    description:
      "世界の温帯から寒帯に広く分布する草本の属。道ばたの雑草から高山の種まで含む。",
    characteristics: [
      "白い花びらの先が2つに裂けるものが多い",
      "茎や葉に毛があるものが多い",
      "葉が対生する",
    ],
  },
  {
    slug: "iris",
    name: "アヤメ属",
    scientific_name: "Iris",
    description:
      "北半球の温帯に広く分布する多年草の属。日本のアヤメ、カキツバタ、ハナショウブは古くから観賞されてきた。",
    characteristics: [
      "外側の3枚の花被片が垂れる",
      "花柱が花びらのように広がる",
      "剣形の葉が扇状に並ぶ",
    ],
  },
  {
    slug: "narcissus",
    name: "スイセン属",
    scientific_name: "Narcissus",
    description:
      "地中海沿岸を中心に分布する球根植物の属。冬から春の花として多くの品種が栽培される。全体が有毒。",
    characteristics: [
      "花の中心に筒やカップ形の副花冠がある",
      "花被片が6枚ある",
      "葉が根元から出る",
    ],
  },
  {
    slug: "allium",
    name: "ネギ属",
    scientific_name: "Allium",
    description:
      "北半球に広く分布する草本の大きな属。ネギ、タマネギ、ニンニク、ニラなど重要な野菜を含む。",
    characteristics: [
      "傷つけると独特のにおいがする",
      "小花が茎の先に傘状に集まる",
      "鱗茎をもつものが多い",
    ],
  },
  {
    slug: "lycoris",
    name: "ヒガンバナ属",
    scientific_name: "Lycoris",
    description:
      "東アジアに分布する球根植物の属。秋の彼岸のころに咲くヒガンバナが有名で、全体が有毒。",
    characteristics: [
      "花の時期に葉がない",
      "花が茎の先に輪になってつく",
      "雄しべが長く突き出るものが多い",
    ],
  },
  {
    slug: "ipheion",
    name: "ハナニラ属",
    scientific_name: "Ipheion",
    description:
      "南アメリカに分布する球根植物の属。ハナニラは観賞用に植えられ、道ばたにも野生化している。",
    characteristics: [
      "茎の先に星形の花が1つ咲く",
      "葉を傷つけるとニラに似たにおいがする",
      "葉が細長い",
    ],
  },
  {
    slug: "shortia",
    name: "イワカガミ属",
    scientific_name: "Shortia",
    description:
      "東アジアと北アメリカに分布する常緑多年草の属。光沢のある葉を鏡に見立てた名をもつ。イワカガミを別属 Schizocodon に分ける分類もある。",
    characteristics: [
      "葉は丸みがあり、光沢がある",
      "葉が根元に集まる",
      "花びらの先が細かく裂ける",
    ],
  },
  {
    slug: "diapensia",
    name: "イワウメ属",
    scientific_name: "Diapensia",
    description:
      "北極周辺からヒマラヤにかけての寒冷地に分布する常緑低木の小さな属。日本では高山の岩場にイワウメが生える。",
    characteristics: [
      "地面に密着してマット状に広がる",
      "葉が小さく厚い",
      "ウメに似た5裂の花が咲く",
    ],
  },
  {
    slug: "rhodiola",
    name: "イワベンケイ属",
    scientific_name: "Rhodiola",
    description:
      "北半球の寒冷地や高山に分布する多年草の属。イワベンケイは海外で「ロディオラ」と呼ばれ、利用されてきた。",
    characteristics: [
      "厚みのある葉をもつ",
      "太い根茎がある",
      "雌株と雄株に分かれる種が多い",
    ],
  },
  {
    slug: "hedera",
    name: "キヅタ属",
    scientific_name: "Hedera",
    description:
      "ヨーロッパから東アジア、北アフリカに分布する常緑つる植物の属。アイビーの名で壁面緑化や鉢植えに使われる。",
    characteristics: [
      "付着根で木や壁に張りつく",
      "若い枝の葉は裂け、花のつく枝の葉は裂けない",
      "小花が球状に集まる",
    ],
  },
  {
    slug: "aralia",
    name: "タラノキ属",
    scientific_name: "Aralia",
    description:
      "アジアと南北アメリカに分布する樹木や多年草の属。日本では山菜になるタラノキとウドを含む。",
    characteristics: [
      "大きな羽状複葉をもつ",
      "白い小花が球状に集まる",
      "実は黒紫色に熟す",
    ],
  },
  {
    slug: "fatsia",
    name: "ヤツデ属",
    scientific_name: "Fatsia",
    description:
      "東アジアに分布する常緑低木の小さな属。日本のヤツデは、日陰に強い庭木として知られる。",
    characteristics: [
      "大きな葉が手のひら状に裂ける",
      "白い小花が球状に集まる",
      "葉が枝先に集まる",
    ],
  },
  {
    slug: "dendropanax",
    name: "カクレミノ属",
    scientific_name: "Dendropanax",
    description:
      "アジアとアメリカの熱帯から暖地に分布する常緑樹の属。日本のカクレミノは、日陰の庭木として植えられる。",
    characteristics: [
      "裂ける葉と裂けない葉が混じるものがある",
      "葉に光沢がある",
      "小花が傘状に集まる",
    ],
  },
  {
    slug: "edgeworthia",
    name: "ミツマタ属",
    scientific_name: "Edgeworthia",
    description:
      "ヒマラヤから中国にかけて分布する落葉低木の小さな属。ミツマタの樹皮は和紙や紙幣の原料に使われる。",
    characteristics: [
      "枝が3本ずつに分かれる",
      "筒形の小花が球状に集まる",
      "花の外側に白い毛がある",
    ],
  },
  {
    slug: "daphne",
    name: "ジンチョウゲ属",
    scientific_name: "Daphne",
    description:
      "ユーラシアと北アフリカに分布する低木の属。早春に香るジンチョウゲが庭木として親しまれる。有毒な種が多い。",
    characteristics: [
      "花びらに見えるのは萼",
      "花の筒の先が4つに裂ける",
      "樹皮が丈夫で切れにくい",
    ],
  },
  {
    slug: "pieris",
    name: "アセビ属",
    scientific_name: "Pieris",
    description:
      "東アジアと北アメリカなどに分布する常緑低木の属。アセビは有毒で、シカが食べ残すため奈良公園などに多い。",
    characteristics: [
      "つぼ形の花が房になって垂れる",
      "葉が枝先に集まる",
      "葉の縁に細かい鋸歯がある",
    ],
  },
  {
    slug: "enkianthus",
    name: "ドウダンツツジ属",
    scientific_name: "Enkianthus",
    description:
      "東アジアからヒマラヤに分布する落葉低木を中心とした属。秋の紅葉が美しく、生垣や庭木に使われる。",
    characteristics: [
      "つぼ形や鐘形の花が垂れ下がる",
      "葉が枝先に輪のように集まる",
      "紅葉が鮮やか",
    ],
  },
  {
    slug: "monotropastrum",
    name: "ギンリョウソウ属",
    scientific_name: "Monotropastrum",
    description:
      "アジアに分布する、葉緑素をもたない多年草の小さな属。菌類から養分を得て、暗い林の中に生える。",
    characteristics: [
      "全体が白く透き通る",
      "葉が鱗片状に退化する",
      "茎の先に花が1つ下を向いて咲く",
    ],
  },
  {
    slug: "rhododendron",
    name: "ツツジ属",
    scientific_name: "Rhododendron",
    description:
      "北半球の温帯や熱帯の高山に分布する、非常に大きな属。ツツジ、サツキ、シャクナゲを含み、園芸品種も数多い。",
    characteristics: [
      "花は漏斗形〜鐘形",
      "雄しべの数が見分けの手がかりになる",
      "葯の先の穴から花粉が出る",
    ],
  },
  {
    slug: "arbutus",
    name: "イチゴノキ属",
    scientific_name: "Arbutus",
    description:
      "地中海沿岸や北アメリカなどに分布する常緑樹の属。イチゴに似た赤い実をつけるイチゴノキが庭木に使われる。",
    characteristics: [
      "つぼ形の小花が房になる",
      "樹皮がはがれる種が多い",
      "実は丸く、表面に粒状の突起があるものが多い",
    ],
  },
  {
    slug: "gaultheria",
    name: "シラタマノキ属",
    scientific_name: "Gaultheria",
    description:
      "アジア、アメリカ、オセアニアなどに分布する常緑低木の属。実や葉に、湿布薬のような香りをもつ種がある。",
    characteristics: [
      "つぼ形や鐘形の小花が咲く",
      "萼が厚くなって実を包む",
      "背の低い種が多い",
    ],
  },
  {
    slug: "cassiope",
    name: "イワヒゲ属",
    scientific_name: "Cassiope",
    description:
      "北半球の寒冷地や高山に分布する常緑小低木の属。日本では高山の岩場にイワヒゲが生える。",
    characteristics: [
      "鱗片状の葉が茎を覆う",
      "白い鐘形の花が下を向く",
      "背が低く、地面をはう",
    ],
  },
  {
    slug: "kalmia",
    name: "カルミア属",
    scientific_name: "Kalmia",
    description:
      "北アメリカを中心に分布する低木の属。金平糖のようなつぼみをつけるカルミアが庭木に使われる。有毒。",
    characteristics: [
      "花が皿形に開く",
      "雄しべが花びらのくぼみに収まり、触れると跳ねる",
      "葉に光沢がある",
    ],
  },
  {
    slug: "vaccinium",
    name: "スノキ属",
    scientific_name: "Vaccinium",
    description:
      "北半球を中心に分布する低木の属。ブルーベリー、クランベリー、コケモモなど、実を食べる種が多い。",
    characteristics: [
      "花はつぼ形や鐘形",
      "実は丸い液果になる",
      "実の先に萼の跡が残る",
    ],
  },
  {
    slug: "epigaea",
    name: "イワナシ属",
    scientific_name: "Epigaea",
    description:
      "日本、北アメリカ東部、西アジアの黒海沿岸に離れて分布する常緑小低木の属。日本のイワナシの実は、ナシに似た味がする。",
    characteristics: [
      "茎が地面をはう",
      "葉に粗い毛がある",
      "筒形の花が枝先に集まる",
    ],
  },
  {
    slug: "leucothoe",
    name: "ハナヒリノキ属",
    scientific_name: "Leucothoe",
    description:
      "アジアと北アメリカに分布する低木の属。ハナヒリノキは有毒で、昔は葉の粉を殺虫に使った。",
    characteristics: [
      "つぼ形の小花が細長い穂に並ぶ",
      "葉が互い違いにつく",
      "乾いた実が裂けて種子を出す",
    ],
  },
  {
    slug: "erica",
    name: "エリカ属",
    scientific_name: "Erica",
    description:
      "南アフリカに種類がとても多く、ヨーロッパにも分布する常緑低木の属。ヒースの荒野をつくる種を含む。",
    characteristics: [
      "葉が針のように細く、輪生する",
      "つぼ形や筒形の花が多数つく",
      "花が枯れても枝に残りやすい",
    ],
  },
  {
    slug: "tripetaleia",
    name: "ホツツジ属",
    scientific_name: "Tripetaleia",
    description:
      "日本の山地に分布する落葉低木の小さな属。有毒で、蜜にも毒が含まれるとされる。",
    characteristics: [
      "花びらは3枚前後で反り返る",
      "花柱が長く突き出る",
      "花が枝先に穂状につく",
    ],
  },
  {
    slug: "lyonia",
    name: "ネジキ属",
    scientific_name: "Lyonia",
    description:
      "アジアと北アメリカなどに分布する樹木の属。日本のネジキは、幹の樹皮がねじれることで知られる。有毒。",
    characteristics: [
      "つぼ形の白い花が枝の下側に並ぶ",
      "葉が互い違いにつく",
      "上向きの乾いた実をつける",
    ],
  },
  {
    slug: "pyrola",
    name: "イチヤクソウ属",
    scientific_name: "Pyrola",
    description:
      "北半球の温帯から寒帯に分布する常緑多年草の属。菌類と深く結びついて育ち、移植が難しい。",
    characteristics: [
      "葉が根元に集まる",
      "花が下向きに穂につく",
      "花柱が長く曲がるものが多い",
    ],
  },
  {
    slug: "phyllodoce",
    name: "ツガザクラ属",
    scientific_name: "Phyllodoce",
    description:
      "北半球の寒冷地や高山に分布する常緑小低木の属。日本の高山ではアオノツガザクラなどとともに群落をつくる。",
    characteristics: [
      "細い線形の葉が密につく",
      "つぼ形や鐘形の花が枝先に垂れる",
      "背が低い",
    ],
  },
  {
    slug: "illicium",
    name: "シキミ属",
    scientific_name: "Illicium",
    description:
      "東アジアと北アメリカなどに分布する常緑樹の属。香辛料の八角を含むが、日本のシキミは実を中心に猛毒をもつ。",
    characteristics: [
      "葉に香りがある",
      "細長い花びらが多数ある",
      "実が星形に集まる",
    ],
  },
  {
    slug: "kadsura",
    name: "サネカズラ属",
    scientific_name: "Kadsura",
    description:
      "アジアの暖地に分布する常緑つる植物の属。サネカズラは樹液を整髪に使い、「美男葛」とも呼ばれた。",
    characteristics: [
      "つるで絡みつく",
      "花が葉のつけ根から垂れる",
      "赤い実が球状に集まる",
    ],
  },
  {
    slug: "nandina",
    name: "ナンテン属",
    scientific_name: "Nandina",
    description:
      "ナンテン1種だけからなる属。中国などに分布し、「難を転ずる」縁起木として庭に植えられる。",
    characteristics: [
      "2〜3回羽状複葉をもつ",
      "白い小花が円錐状に集まる",
      "赤い実が冬まで残る",
    ],
  },
  {
    slug: "diphylleia",
    name: "サンカヨウ属",
    scientific_name: "Diphylleia",
    description:
      "日本、中国、北アメリカ東部に離れて分布する多年草の属。サンカヨウの白い花びらは、雨に濡れると透き通る。",
    characteristics: [
      "大きな葉が2枚つく",
      "葉が2つに深く裂ける",
      "青い実がなる",
    ],
  },
  {
    slug: "epimedium",
    name: "イカリソウ属",
    scientific_name: "Epimedium",
    description:
      "東アジアから地中海沿岸に分布する多年草の属。船の錨に似た花をもち、山野草として栽培される。",
    characteristics: [
      "花びらに長い距をもつものが多い",
      "葉が3枚ずつの小葉に分かれる",
      "小葉の縁に毛のような鋸歯がある",
    ],
  },
  {
    slug: "berberis",
    name: "メギ属",
    scientific_name: "Berberis",
    description:
      "世界の温帯に広く分布する低木の属。生垣に使われるメギのほか、羽状複葉のヒイラギナンテンも含む。",
    characteristics: [
      "枝や葉にとげがあるものが多い",
      "黄色い花が咲く",
      "雄しべに触れると内側へ動く",
    ],
  },
  {
    slug: "pelargonium",
    name: "テンジクアオイ属",
    scientific_name: "Pelargonium",
    description:
      "南アフリカを中心に分布する草本や低木の属。ゼラニウムの名で鉢花にされ、葉に香りのある種も多い。",
    characteristics: [
      "花が左右対称になるものが多い",
      "上側の2枚の花びらが下と異なる",
      "葉に香りや模様をもつものがある",
    ],
  },
  {
    slug: "geranium",
    name: "フウロソウ属",
    scientific_name: "Geranium",
    description:
      "世界の温帯に分布する草本の属。薬草のゲンノショウコや、高原に咲くハクサンフウロを含む。",
    characteristics: [
      "同じ形の花びらが5枚ある",
      "葉が手のひら状に裂ける",
      "実が下から巻き上がって種子を飛ばす",
    ],
  },
  {
    slug: "saxifraga",
    name: "ユキノシタ属",
    scientific_name: "Saxifraga",
    description:
      "北半球の寒冷地や高山を中心に分布する多年草の属。湿った岩場のユキノシタは、葉を食用や民間薬にしてきた。",
    characteristics: [
      "花びらは5枚",
      "雄しべは10本",
      "葉が根元に集まるものが多い",
    ],
  },
  {
    slug: "chrysosplenium",
    name: "ネコノメソウ属",
    scientific_name: "Chrysosplenium",
    description:
      "北半球の温帯に分布する小さな多年草の属。沢沿いの湿った場所に生え、裂けた実をネコの目に見立てた。",
    characteristics: [
      "花びらがない",
      "萼片は4枚",
      "花の周りの葉が黄色く色づくものが多い",
    ],
  },
  {
    slug: "hamamelis",
    name: "マンサク属",
    scientific_name: "Hamamelis",
    description:
      "東アジアと北アメリカに分布する落葉樹の属。早春の花木として植えられ、海外では樹皮や葉の抽出物が化粧水に使われる。",
    characteristics: [
      "細長いリボン状の花びらが4枚ある",
      "花が冬〜早春または秋に咲く",
      "葉の基部が左右でずれる",
    ],
  },
  {
    slug: "corylopsis",
    name: "トサミズキ属",
    scientific_name: "Corylopsis",
    description:
      "東アジアからヒマラヤに分布する落葉低木の属。早春に垂れる淡黄色の花が、庭木として好まれる。",
    characteristics: [
      "葉より先に花が咲く",
      "花が穂になって垂れる",
      "葉はハート形で側脈がくっきりする",
    ],
  },
  {
    slug: "chimonanthus",
    name: "ロウバイ属",
    scientific_name: "Chimonanthus",
    description:
      "中国に分布する低木の小さな属。真冬に蝋細工のような香りのよい花を咲かせるロウバイが植えられる。種子は有毒。",
    characteristics: [
      "花びらが多数あり、らせん状に並ぶ",
      "葉が対生する",
      "壺のような形の偽果をつける",
    ],
  },
  {
    slug: "cyclamen",
    name: "シクラメン属",
    scientific_name: "Cyclamen",
    description:
      "地中海沿岸から西アジアに分布する球根植物の属。冬の鉢花として広く栽培される。",
    characteristics: [
      "花びらが上に反り返る",
      "花が下を向く",
      "丸い塊茎をもつ",
    ],
  },
  {
    slug: "primula",
    name: "サクラソウ属",
    scientific_name: "Primula",
    description:
      "北半球の温帯から高山に分布する草本の属。日本のサクラソウは江戸時代から品種改良が進み、西洋種はプリムラと呼ばれる。",
    characteristics: [
      "葉が根元に集まる",
      "花が5つに裂ける",
      "雌しべの長い株と短い株に分かれる種が多い",
    ],
  },
  {
    slug: "ardisia",
    name: "ヤブコウジ属",
    scientific_name: "Ardisia",
    description:
      "アジアやアメリカの熱帯から暖地に多い常緑樹の属。マンリョウやヤブコウジは、正月の縁起物にされる。",
    characteristics: [
      "葉に光沢がある",
      "花が下向きに咲く",
      "赤い実が長く残る",
    ],
  },
  {
    slug: "stachyurus",
    name: "キブシ属",
    scientific_name: "Stachyurus",
    description:
      "東アジアからヒマラヤに分布する低木の属。日本のキブシは山地の林縁に多く、実をお歯黒に使った。",
    characteristics: [
      "花が長い穂になって垂れる",
      "葉より先に花が咲くものが多い",
      "花びらは4枚",
    ],
  },
  {
    slug: "nemophila",
    name: "ネモフィラ属",
    scientific_name: "Nemophila",
    description:
      "北アメリカに分布する一年草の属。青い花の「インシグニスブルー」が、花畑の植物として人気を集める。",
    characteristics: [
      "皿形の花が5つに裂ける",
      "葉が羽状に裂ける",
      "茎が低く広がる",
    ],
  },
  {
    slug: "arisaema",
    name: "テンナンショウ属",
    scientific_name: "Arisaema",
    description:
      "東アジアを中心に分布する多年草の属。日本に種類が多く、株の大きさによって性別が変わる。有毒。",
    characteristics: [
      "筒形の仏炎苞が花の穂を包む",
      "葉が複数の小葉に分かれる",
      "赤い実がトウモロコシ状につく",
    ],
  },
  {
    slug: "lysichiton",
    name: "ミズバショウ属",
    scientific_name: "Lysichiton",
    description:
      "東アジアと北アメリカに1種ずつが分布する多年草の属。日本では湿原に咲くミズバショウが知られる。",
    characteristics: [
      "大きな仏炎苞がある",
      "湿地に生える",
      "花後に葉が大きく伸びる",
    ],
  },
  {
    slug: "chloranthus",
    name: "チャラン属",
    scientific_name: "Chloranthus",
    description:
      "アジアに分布する多年草や低木の属。日本の林にはヒトリシズカやフタリシズカが生える。",
    characteristics: [
      "花びらがない",
      "白く見えるのは雄しべの一部",
      "葉が茎の上部に集まる",
    ],
  },
  {
    slug: "morella",
    name: "ヤマモモ属",
    scientific_name: "Morella",
    description:
      "アジア、アフリカ、アメリカなどに分布する樹木の属。ヤマモモの実は食用になり、根に菌が共生してやせ地でも育つ。",
    characteristics: [
      "葉が枝先に集まる",
      "雌株と雄株に分かれるものが多い",
      "実の表面が粒状になる",
    ],
  },
  {
    slug: "buxus",
    name: "ツゲ属",
    scientific_name: "Buxus",
    description:
      "ユーラシア、アフリカ、中米などに分布する常緑樹の属。材が緻密で、ツゲは櫛や印鑑、将棋の駒に使われる。",
    characteristics: [
      "葉が小さく、対生する",
      "葉の縁に鋸歯がない",
      "花は小さく、花びらがない",
    ],
  },
  {
    slug: "styrax",
    name: "エゴノキ属",
    scientific_name: "Styrax",
    description:
      "アジア、アメリカ、地中海沿岸に分布する樹木の属。エゴノキの果皮は有毒で、樹脂を香料にする種もある。",
    characteristics: [
      "白い花が下向きに咲くものが多い",
      "花が深く5つほどに裂ける",
      "星形の毛をもつものが多い",
    ],
  },
  {
    slug: "celtis",
    name: "エノキ属",
    scientific_name: "Celtis",
    description:
      "北半球の温帯から熱帯に分布する樹木の属。江戸時代に一里塚へ植えられたエノキは、オオムラサキの幼虫の食樹でもある。",
    characteristics: [
      "葉の基部から3本の脈が目立つ",
      "葉の基部が左右でずれる",
      "小さな丸い実がなる",
    ],
  },
  {
    slug: "aphananthe",
    name: "ムクノキ属",
    scientific_name: "Aphananthe",
    description:
      "アジアなどに分布する樹木の小さな属。ムクノキの葉はざらつき、木工品などを磨くのに使われた。",
    characteristics: [
      "葉の表面がざらつく",
      "側脈が鋸歯の先まで届く",
      "実は黒紫色に熟し、甘い",
    ],
  },
  {
    slug: "lagerstroemia",
    name: "サルスベリ属",
    scientific_name: "Lagerstroemia",
    description:
      "アジアからオーストラリアに分布する樹木の属。夏の花木として街路や庭に植えられる。",
    characteristics: [
      "花びらが縮れる",
      "樹皮がはがれてなめらかになるものが多い",
      "実が裂けて翼のある種子が出る",
    ],
  },
  {
    slug: "punica",
    name: "ザクロ属",
    scientific_name: "Punica",
    description:
      "西アジアなどに分布する落葉樹の小さな属。古くから栽培され、花を楽しむハナザクロもある。",
    characteristics: [
      "萼が厚く、赤く色づく",
      "実の先に萼が残る",
      "多肉質の外皮をもつ種子が多数入る",
    ],
  },
  {
    slug: "lythrum",
    name: "ミソハギ属",
    scientific_name: "Lythrum",
    description:
      "世界の温帯に広く分布する草本の属。湿地に生えるミソハギは、盆の花として供えられる。",
    characteristics: [
      "紅紫色の花が穂状につく",
      "萼が筒形になる",
      "雄しべと雌しべの長さが株ごとに違う種がある",
    ],
  },
  {
    slug: "euonymus",
    name: "ニシキギ属",
    scientific_name: "Euonymus",
    description:
      "北半球を中心に分布する樹木やつる植物の属。紅葉の美しいニシキギや、生垣のマサキを含む。種子などが有毒な種もある。",
    characteristics: [
      "葉が対生するものが多い",
      "花は小さく、4〜5枚の花びらが平らに開く",
      "裂けた実から赤い仮種皮に包まれた種子が出る",
    ],
  },
  {
    slug: "parnassia",
    name: "ウメバチソウ属",
    scientific_name: "Parnassia",
    description:
      "北半球の温帯から寒帯に分布する多年草の属。湿った草地に咲くウメバチソウは、花の形が梅鉢の紋に似る。",
    characteristics: [
      "茎の先に花が1つ咲く",
      "先が裂けた仮雄しべがある",
      "茎の途中に葉が1枚つく",
    ],
  },
  {
    slug: "clethra",
    name: "リョウブ属",
    scientific_name: "Clethra",
    description:
      "アジアとアメリカなどに分布する樹木の属。日本のリョウブは若葉を飢饉のときの食料にした。",
    characteristics: [
      "白い小花が細長い穂に集まる",
      "葉が枝先に集まる",
      "樹皮がはがれてまだら模様になるものがある",
    ],
  },
  {
    slug: "hibiscus",
    name: "フヨウ属",
    scientific_name: "Hibiscus",
    description:
      "世界の熱帯から温帯に広く分布する草本や樹木の属。ムクゲやフヨウのほか、南国の花のブッソウゲ（ハイビスカス）を含む。",
    characteristics: [
      "雄しべが合着して筒になる",
      "花びらは5枚で大きい",
      "花が1日でしぼむものが多い",
    ],
  },
  {
    slug: "firmiana",
    name: "アオギリ属",
    scientific_name: "Firmiana",
    description:
      "アジアの熱帯から暖地に分布する樹木の属。アオギリは若い幹の緑色が美しく、街路樹にも使われる。",
    characteristics: [
      "大きな葉が手のひら状に裂ける",
      "花に花びらがない",
      "舟形に開いた実の縁に種子がつく",
    ],
  },
  {
    slug: "tilia",
    name: "シナノキ属",
    scientific_name: "Tilia",
    description:
      "北半球の温帯に分布する落葉高木の属。樹皮の繊維を布や縄に使い、花はよい蜜源になる。ヨーロッパでは街路樹に植えられる。",
    characteristics: [
      "葉がゆがんだハート形",
      "花序の柄にへら形の苞がつく",
      "花に香りがある",
    ],
  },
  {
    slug: "aucuba",
    name: "アオキ属",
    scientific_name: "Aucuba",
    description:
      "東アジアからヒマラヤに分布する常緑低木の属。日陰に強く、斑入りのアオキは海外の庭にも植えられる。",
    characteristics: [
      "葉が対生し、光沢がある",
      "雌株と雄株に分かれる",
      "実は赤く熟す",
    ],
  },
  {
    slug: "ilex",
    name: "モチノキ属",
    scientific_name: "Ilex",
    description:
      "世界の温帯から熱帯に分布する樹木の大きな属。樹皮から鳥もちをとったモチノキや、西洋の飾りに使うセイヨウヒイラギを含む。",
    characteristics: [
      "雌株と雄株に分かれる",
      "小さな花が葉のつけ根に集まる",
      "赤や黒の丸い実がなる",
    ],
  },
  {
    slug: "podocarpus",
    name: "マキ属",
    scientific_name: "Podocarpus",
    description:
      "南半球を中心に、アジアの暖地にも分布する常緑針葉樹の属。日本ではイヌマキが庭木や生垣に使われる。",
    characteristics: [
      "葉は平たい線形で幅がある",
      "種子の下の花托がふくらんで色づく",
      "雌株と雄株に分かれる",
    ],
  },
  {
    slug: "abelia",
    name: "アベリア属",
    scientific_name: "Abelia",
    description:
      "アジアに分布する低木の属。交配で生まれたハナゾノツクバネウツギが、アベリアの名で道路沿いに植えられる。",
    characteristics: [
      "花は小さな筒形〜漏斗形",
      "花後も萼片が残る",
      "葉が対生する",
    ],
  },
  {
    slug: "lonicera",
    name: "スイカズラ属",
    scientific_name: "Lonicera",
    description:
      "北半球に広く分布する低木やつる植物の属。花の蜜を吸って遊んだスイカズラは、海外ではハニーサックルと呼ばれる。",
    characteristics: [
      "花が2つずつ並ぶものが多い",
      "花が上下の唇形に分かれるものが多い",
      "葉が対生する",
    ],
  },
  {
    slug: "weigela",
    name: "タニウツギ属",
    scientific_name: "Weigela",
    description:
      "東アジアに分布する落葉低木の属。日本海側の山地に多いタニウツギなどが、初夏に淡紅色の花を咲かせる。",
    characteristics: [
      "花は漏斗形で5つに裂ける",
      "葉が対生する",
      "細長い実が2つに裂ける",
    ],
  },
  {
    slug: "patrinia",
    name: "オミナエシ属",
    scientific_name: "Patrinia",
    description:
      "アジアに分布する多年草の属。秋の七草のオミナエシと、白花のオトコエシが知られる。",
    characteristics: [
      "小さな花が平たく集まる",
      "葉が対生する",
      "乾かすと独特のにおいを出すものがある",
    ],
  },
  {
    slug: "chamerion",
    name: "ヤナギラン属",
    scientific_name: "Chamerion",
    description:
      "北半球の冷涼な地域に分布する多年草の属。山火事や伐採の跡地にいち早く群生するヤナギランが代表種。",
    characteristics: [
      "細長いヤナギのような葉が互い違いにつく",
      "紅紫色の4弁花が長い穂に咲く",
      "種子に白い綿毛がある",
    ],
  },
  {
    slug: "oenothera",
    name: "マツヨイグサ属",
    scientific_name: "Oenothera",
    description:
      "アメリカ大陸に分布する草本の属。日本には複数の種が帰化し、「月見草」と呼ばれることもある。",
    characteristics: [
      "花びらは4枚",
      "雌しべの先が十字形に分かれる",
      "夕方に開く種が多い",
    ],
  },
  {
    slug: "hemerocallis",
    name: "ワスレグサ属",
    scientific_name: "Hemerocallis",
    description:
      "東アジアを中心に分布する多年草の属。園芸ではヘメロカリスやデイリリーの名で、多くの品種が作られた。",
    characteristics: [
      "花は漏斗形で、1日でしぼむ",
      "細長い葉が左右に重なって出る",
      "1本の茎に次々と花が咲く",
    ],
  },
  {
    slug: "paulownia",
    name: "キリ属",
    scientific_name: "Paulownia",
    description:
      "東アジアに分布する落葉高木の属。キリの材は軽くて湿気に強く、箪笥や箱に使われる。",
    characteristics: [
      "大きな葉が対生する",
      "紫色の筒形の花が円錐状に集まる",
      "実が裂けて翼のある種子が飛ぶ",
    ],
  },
  {
    slug: "paeonia",
    name: "ボタン属",
    scientific_name: "Paeonia",
    description:
      "ユーラシアと北アメリカに分布する低木や多年草の属。木のボタンと草のシャクヤクが、古くから観賞用に栽培される。",
    characteristics: [
      "大きな花が茎の先に咲く",
      "多数の雄しべがある",
      "葉が大きな複葉になる",
    ],
  },
  {
    slug: "reynoutria",
    name: "イタドリ属",
    scientific_name: "Reynoutria",
    description:
      "東アジアに分布する大型多年草の属。イタドリの若い茎は山菜になる一方、欧米では侵略的な外来種になっている。Fallopia に含める分類もある。",
    characteristics: [
      "茎が中空で節がある",
      "白い小花が穂に集まる",
      "実に3枚の翼がある",
    ],
  },
  {
    slug: "rumex",
    name: "ギシギシ属",
    scientific_name: "Rumex",
    description:
      "世界の温帯に広く分布する草本の属。スイバのように酸味のある葉をもつ種があり、野菜のソレルもこの仲間。",
    characteristics: [
      "花びらのない緑や赤の小花が穂に輪生する",
      "内側の花被片が実を包む",
      "茎の節に鞘がある",
    ],
  },
  {
    slug: "persicaria",
    name: "イヌタデ属",
    scientific_name: "Persicaria",
    description:
      "世界に広く分布する草本の属。道ばたのイヌタデ、薬味になるヤナギタデ、染料のアイを含む。",
    characteristics: [
      "茎の節に鞘状の托葉がある",
      "小花が穂や球状に集まる",
      "花びらに見えるのは萼",
    ],
  },
  {
    slug: "fagopyrum",
    name: "ソバ属",
    scientific_name: "Fagopyrum",
    description:
      "東アジアに分布する草本の属。実を粉にして食べるソバとダッタンソバが栽培される。",
    characteristics: [
      "実は三角形で角がある",
      "葉がハート形〜三角形",
      "白や淡紅色の小花が集まる",
    ],
  },
  {
    slug: "rubia",
    name: "アカネ属",
    scientific_name: "Rubia",
    description:
      "ユーラシアとアフリカなどに分布する、つる性の草本の属。根を赤い染料に使うアカネとセイヨウアカネが知られる。",
    characteristics: [
      "葉が輪生して見える",
      "茎に下向きのとげがある",
      "実は丸い液果になる",
    ],
  },
  {
    slug: "galium",
    name: "ヤエムグラ属",
    scientific_name: "Galium",
    description:
      "世界の温帯に広く分布する草本の大きな属。菓子の香りづけに使うクルマバソウもこの仲間に含まれる。",
    characteristics: [
      "葉が輪生して見える",
      "花は小さく、4つに裂けるものが多い",
      "実が2つ並び、かぎ状の毛をもつ種がある",
    ],
  },
  {
    slug: "gardenia",
    name: "クチナシ属",
    scientific_name: "Gardenia",
    description:
      "アジアやアフリカの熱帯から暖地に分布する常緑樹の属。クチナシの実は、栗きんとんなどの黄色い着色に使われる。",
    characteristics: [
      "香りの強い白い花が咲く",
      "葉が対生し、光沢がある",
      "実の先に萼片が残る",
    ],
  },
  {
    slug: "paederia",
    name: "ヘクソカズラ属",
    scientific_name: "Paederia",
    description:
      "アジアなどに分布するつる植物の属。ヘクソカズラは葉や実をつぶすと臭く、その名がついた。",
    characteristics: [
      "葉が対生する",
      "花は筒形で、内側が赤紫色のものがある",
      "丸い実が枯れた後も残る",
    ],
  },
  {
    slug: "oxalis",
    name: "カタバミ属",
    scientific_name: "Oxalis",
    description:
      "世界に広く分布し、南アメリカと南アフリカに種類の多い草本の属。葉にシュウ酸を含み、酸味がある。",
    characteristics: [
      "ハート形の小葉が3枚つくものが多い",
      "葉が夜に閉じる",
      "実がはじけて種子を飛ばすものが多い",
    ],
  },
  {
    slug: "betula",
    name: "カバノキ属",
    scientific_name: "Betula",
    description:
      "北半球の温帯から寒帯に分布する落葉樹の属。高原に白い幹が並ぶシラカンバや、山地のダケカンバを含む。",
    characteristics: [
      "樹皮が薄くはがれるものが多い",
      "雄花の穂が垂れ下がる",
      "実の穂が熟すとばらばらに崩れる",
    ],
  },
  {
    slug: "carpinus",
    name: "クマシデ属",
    scientific_name: "Carpinus",
    description:
      "北半球の温帯に分布する落葉樹の属。雑木林に多いイヌシデやアカシデは、盆栽にも使われる。",
    characteristics: [
      "葉の側脈が平行に多く並ぶ",
      "葉のような果苞が房になって垂れる",
      "樹皮に縦の筋が出るものがある",
    ],
  },
  {
    slug: "alnus",
    name: "ハンノキ属",
    scientific_name: "Alnus",
    description:
      "北半球の温帯を中心に分布する落葉樹の属。根に菌が共生してやせ地や湿地でも育ち、緑化に使われる。",
    characteristics: [
      "松ぼっくりに似た小さな果穂が枝に残る",
      "葉より先に花が咲くものが多い",
      "雄花の穂が垂れ下がる",
    ],
  },
  {
    slug: "juglans",
    name: "クルミ属",
    scientific_name: "Juglans",
    description:
      "アジア、アメリカ、ヨーロッパ南東部に分布する落葉高木の属。日本では川沿いにオニグルミが生え、種子を食用にする。",
    characteristics: [
      "大きな奇数羽状複葉をもつ",
      "枝の髄がはしご状に仕切られる",
      "硬い殻に包まれた種子が入る",
    ],
  },
  {
    slug: "ficus",
    name: "イチジク属",
    scientific_name: "Ficus",
    description:
      "世界の熱帯から暖地に分布する非常に大きな属。気根を伸ばすガジュマルなどを含み、それぞれ決まったコバチが花粉を運ぶ種が多い。",
    characteristics: [
      "花が袋状の花嚢の中に隠れる",
      "切ると白い乳液が出る",
      "枝に托葉の輪状の跡が残る",
    ],
  },
  {
    slug: "morus",
    name: "クワ属",
    scientific_name: "Morus",
    description:
      "アジアやアメリカなどの温帯から熱帯に分布する落葉樹の属。葉はカイコの餌になり、実は甘く食べられる。",
    characteristics: [
      "同じ木に裂ける葉と裂けない葉がある",
      "切ると白い乳液が出る",
      "小さな実が集まって1つの実に見える",
    ],
  },
  {
    slug: "daphniphyllum",
    name: "ユズリハ属",
    scientific_name: "Daphniphyllum",
    description:
      "アジアの熱帯から暖地に分布する常緑樹の属。新しい葉が育ってから古い葉が落ちるユズリハは、正月飾りに使われる。有毒。",
    characteristics: [
      "葉が枝先に集まる",
      "雌株と雄株に分かれる",
      "実は黒っぽい藍色に熟す",
    ],
  },
  {
    slug: "melia",
    name: "センダン属",
    scientific_name: "Melia",
    description:
      "アジアからオーストラリアなどに分布する落葉樹の小さな属。成長が速いセンダンは、公園や街路に植えられる。実は有毒。",
    characteristics: [
      "2〜3回羽状複葉をもつ",
      "淡紫色の花が咲く",
      "黄色い実が落葉後も枝に残る",
    ],
  },
  {
    slug: "diospyros",
    name: "カキノキ属",
    scientific_name: "Diospyros",
    description:
      "世界の熱帯を中心に、温帯にも分布する樹木の属。果樹のカキノキと、黒檀をとる種を含む。",
    characteristics: [
      "葉に鋸歯がない",
      "萼が実のへたとして大きく残る",
      "雄花と雌花が分かれるものが多い",
    ],
  },
  {
    slug: "rhus",
    name: "ヌルデ属",
    scientific_name: "Rhus",
    description:
      "北半球などに分布する樹木の属。ヌルデの葉にできる虫こぶは「五倍子」と呼ばれ、染料やお歯黒に使われた。",
    characteristics: [
      "羽状複葉をもつものが多い",
      "秋に赤く紅葉する",
      "小さな実が房になる",
    ],
  },
  {
    slug: "toxicodendron",
    name: "ウルシ属",
    scientific_name: "Toxicodendron",
    description:
      "アジアとアメリカに分布する樹木やつる植物の属。樹液から漆をとるウルシを含み、触れるとかぶれるので注意が必要。",
    characteristics: [
      "複葉をもつ",
      "樹液が皮膚炎を起こす",
      "実は白〜黄褐色で房になる",
    ],
  },
  {
    slug: "mallotus",
    name: "アカメガシワ属",
    scientific_name: "Mallotus",
    description:
      "アジアからオーストラリアなどの熱帯に多い樹木の属。日本のアカメガシワは、空き地にいち早く生える。",
    characteristics: [
      "葉の基部に蜜腺をもつものが多い",
      "雌株と雄株に分かれるものが多い",
      "星形の毛をもつ",
    ],
  },
  {
    slug: "triadica",
    name: "ナンキンハゼ属",
    scientific_name: "Triadica",
    description:
      "アジアに分布する樹木の小さな属。ナンキンハゼは種子から蝋をとるために栽培され、紅葉の美しい街路樹にもなった。",
    characteristics: [
      "葉に鋸歯がない",
      "花が細長い穂につく",
      "切ると白い乳液が出る",
    ],
  },
  {
    slug: "euphorbia",
    name: "トウダイグサ属",
    scientific_name: "Euphorbia",
    description:
      "世界に広く分布する非常に大きな属。道ばたの草からポインセチア、サボテンに似た多肉植物まで姿はさまざま。乳液は有毒。",
    characteristics: [
      "切ると白い乳液が出る",
      "花が杯のような形の花序に集まる",
      "実が3つに分かれる",
    ],
  },
  {
    slug: "zanthoxylum",
    name: "サンショウ属",
    scientific_name: "Zanthoxylum",
    description:
      "アジアやアメリカなどに分布する樹木の属。日本のサンショウや中国の花椒は、香辛料に使われる。",
    characteristics: [
      "枝にとげがあるものが多い",
      "葉は羽状複葉で香りがある",
      "実が裂けて黒い種子が出る",
    ],
  },
  {
    slug: "citrus",
    name: "ミカン属",
    scientific_name: "Citrus",
    description:
      "アジアからオセアニアを原産とする樹木の属。ミカン、ユズ、レモンなど多くの果樹を含み、カラタチは別属に分けることもある。",
    characteristics: [
      "葉に油点があり、香る",
      "枝にとげがあるものが多い",
      "実の中が袋に分かれる",
    ],
  },
  {
    slug: "akebia",
    name: "アケビ属",
    scientific_name: "Akebia",
    description:
      "東アジアに分布する、つる植物の小さな属。山野のアケビやミツバアケビは実が食べられ、つるは籠細工に使われる。",
    characteristics: [
      "葉が掌状複葉になる",
      "雄花と雌花が同じ房につく",
      "熟した実が縦に裂ける",
    ],
  },
  {
    slug: "stauntonia",
    name: "ムベ属",
    scientific_name: "Stauntonia",
    description:
      "アジアの暖地に分布する常緑つる植物の属。日本のムベは暖地の林に生え、甘い実をつける。",
    characteristics: [
      "厚い小葉の掌状複葉をもつ",
      "花びらに見えるのは萼片",
      "実は熟しても裂けないものが多い",
    ],
  },
  {
    slug: "pittosporum",
    name: "トベラ属",
    scientific_name: "Pittosporum",
    description:
      "アジア、アフリカ、オセアニアの暖地に分布する樹木の属。海岸のトベラは、潮風に強い植え込みに使われる。",
    characteristics: [
      "葉が枝先に集まる",
      "花に香りがあるものが多い",
      "裂けた実から粘る種子が出る",
    ],
  },
  {
    slug: "nerium",
    name: "キョウチクトウ属",
    scientific_name: "Nerium",
    description:
      "地中海沿岸からアジアに分布する、キョウチクトウ1種だけからなる属。公害や乾燥に強く道路沿いに植えられるが、全体に強い毒がある。",
    characteristics: [
      "細長く硬い葉が3枚ずつ輪生する",
      "花が5つに裂け、ねじれて重なる",
      "細長い実をつける",
    ],
  },
  {
    slug: "trachelospermum",
    name: "テイカカズラ属",
    scientific_name: "Trachelospermum",
    description:
      "アジアに多いつる植物の属。ジャスミンに似た香りの花が咲き、壁面緑化に使われる。有毒。",
    characteristics: [
      "葉が対生する",
      "花びらがプロペラのようにねじれる",
      "切ると白い乳液が出る",
    ],
  },
  {
    slug: "campsis",
    name: "ノウゼンカズラ属",
    scientific_name: "Campsis",
    description:
      "中国と北アメリカに1種ずつが分布する落葉つる植物の属。夏に咲く橙色の花が庭や塀を彩る。",
    characteristics: [
      "付着根で登る",
      "花は大きな漏斗形",
      "葉は対生する羽状複葉",
    ],
  },
  {
    slug: "liquidambar",
    name: "フウ属",
    scientific_name: "Liquidambar",
    description:
      "アジアや北アメリカなどに分布する樹木の属。フウやモミジバフウは、紅葉する街路樹として植えられる。",
    characteristics: [
      "葉が手のひら状に裂ける",
      "葉が互い違いにつく",
      "とげのような突起のある丸い実が垂れる",
    ],
  },
  {
    slug: "vitis",
    name: "ブドウ属",
    scientific_name: "Vitis",
    description:
      "北半球の温帯に分布するつる植物の属。生食やワイン用のブドウのほか、日本の山地にはヤマブドウが生える。",
    characteristics: [
      "巻きひげが葉と向かい合ってつく",
      "花びらが先でくっついたまま落ちる",
      "実が房になる",
    ],
  },
  {
    slug: "parthenocissus",
    name: "ツタ属",
    scientific_name: "Parthenocissus",
    description:
      "アジアと北アメリカに分布するつる植物の属。ツタは建物の壁を覆い、秋に赤く紅葉する。",
    characteristics: [
      "巻きひげの先が吸盤になるものが多い",
      "葉が裂けるか掌状複葉になる",
      "実は黒紫色に熟す",
    ],
  },
  {
    slug: "ampelopsis",
    name: "ノブドウ属",
    scientific_name: "Ampelopsis",
    description:
      "アジアやアメリカなどに分布するつる植物の属。日本のノブドウは、色とりどりの実をつける。",
    characteristics: [
      "巻きひげで絡む",
      "花びらが5枚で、平たい花序につく",
      "実は食用に向かない",
    ],
  },
  {
    slug: "causonis",
    name: "ヤブガラシ属",
    scientific_name: "Causonis",
    description:
      "アジアからオーストラリアに分布するつる植物の属。日本のヤブガラシは、藪やフェンスを覆う雑草として知られる。",
    characteristics: [
      "花びらは4枚",
      "葉が複数の小葉に分かれる",
      "花の中心の花盤が目立つ",
    ],
  },
  {
    slug: "sciadopitys",
    name: "コウヤマキ属",
    scientific_name: "Sciadopitys",
    description:
      "日本固有のコウヤマキ1種だけからなる属。高野山に多いことが名の由来で、庭木や材木として利用される。",
    characteristics: [
      "2枚の葉が合着した太い線形の葉をもつ",
      "葉が枝先に輪のようにつく",
      "球果は熟すまで2年かかる",
    ],
  },
  {
    slug: "cycas",
    name: "ソテツ属",
    scientific_name: "Cycas",
    description:
      "アジア、オーストラリア、アフリカ東部などに分布する裸子植物の属。沖縄などでは毒を抜いて食料にした歴史がある。",
    characteristics: [
      "大きな羽状の葉が幹の先に集まる",
      "雌株と雄株に分かれる",
      "泳ぐ精子をつくる",
    ],
  },
  {
    slug: "trachycarpus",
    name: "シュロ属",
    scientific_name: "Trachycarpus",
    description:
      "アジアに分布するヤシの仲間の属。寒さに強いシュロは日本でも育ち、幹の繊維を縄やほうきに使う。",
    characteristics: [
      "扇形の葉が深く裂ける",
      "幹が繊維に覆われる",
      "黄色い小花が大きな房になる",
    ],
  },
  {
    slug: "mirabilis",
    name: "オシロイバナ属",
    scientific_name: "Mirabilis",
    description:
      "アメリカ大陸を中心に分布する草本の属。オシロイバナは夕方に開き、種子の白い粉が名の由来になった。",
    characteristics: [
      "花びらに見えるのは萼",
      "花の筒が細長い",
      "萼に似た総苞が花の下にある",
    ],
  },
  {
    slug: "phytolacca",
    name: "ヤマゴボウ属",
    scientific_name: "Phytolacca",
    description:
      "アメリカやアジアなどの熱帯から温帯に分布する草本や樹木の属。根をゴボウと間違える食中毒が起きており、全体が有毒。",
    characteristics: [
      "花びらのない花が房になる",
      "実は黒紫色で汁が多い",
      "葉は大きく、鋸歯がない",
    ],
  },
  {
    slug: "portulaca",
    name: "スベリヒユ属",
    scientific_name: "Portulaca",
    description:
      "世界の熱帯から温帯に分布する多肉質の草本の属。花壇のマツバボタンや、食用にもされるスベリヒユを含む。",
    characteristics: [
      "茎や葉が多肉質",
      "花が日光の下で開く",
      "実の上半分がふたのように外れる",
    ],
  },
  {
    slug: "achyranthes",
    name: "イノコヅチ属",
    scientific_name: "Achyranthes",
    description:
      "世界の熱帯から温帯に分布する草本の小さな属。実が衣服について運ばれ、根は生薬に使われる。",
    characteristics: [
      "葉が対生する",
      "茎の節がふくらむ",
      "実が下を向いて穂に並ぶ",
    ],
  },
  {
    slug: "chenopodium",
    name: "アカザ属",
    scientific_name: "Chenopodium",
    description:
      "世界の温帯を中心に分布する草本の属。畑や空き地のシロザのほか、穀物のキヌアを含む。",
    characteristics: [
      "若い葉に粉状の粒がつく",
      "緑色の小花が集まる",
      "葉が互い違いにつく",
    ],
  },
  {
    slug: "ipomoea",
    name: "サツマイモ属",
    scientific_name: "Ipomoea",
    description:
      "世界の熱帯から温帯に分布する、つる植物を中心とした大きな属。観賞用のアサガオと、作物のサツマイモを含む。",
    characteristics: [
      "花は漏斗形",
      "つぼみがねじれる",
      "柱頭が丸くふくらむ",
    ],
  },
  {
    slug: "calystegia",
    name: "ヒルガオ属",
    scientific_name: "Calystegia",
    description:
      "世界の温帯に分布する、つる性の多年草の属。ヒルガオのほか、海岸に生えるハマヒルガオを含む。",
    characteristics: [
      "花は漏斗形",
      "2枚の大きな苞が萼を包む",
      "地下茎で広がる",
    ],
  },
  {
    slug: "trigonotis",
    name: "キュウリグサ属",
    scientific_name: "Trigonotis",
    description:
      "アジアを中心に分布する草本の属。日本ではキュウリグサが、春の道ばたに小さな水色の花を咲かせる。",
    characteristics: [
      "花が5つに裂ける",
      "花の中心に付属体の輪がある",
      "小さな4つの実に分かれる",
    ],
  },
  {
    slug: "platycodon",
    name: "キキョウ属",
    scientific_name: "Platycodon",
    description:
      "東アジアに分布する、キキョウ1種だけからなる属。根は生薬に使われるが、野生の株は減っている。",
    characteristics: [
      "つぼみが風船のようにふくらむ",
      "花が星形に開く",
      "切ると白い乳液が出る",
    ],
  },
  {
    slug: "adenophora",
    name: "ツリガネニンジン属",
    scientific_name: "Adenophora",
    description:
      "アジアとヨーロッパに分布する多年草の属。日本ではツリガネニンジンやソバナが山野に咲く。",
    characteristics: [
      "花は釣り鐘形で下を向く",
      "花柱の根元を筒形の花盤が囲む",
      "太い根をもつ",
    ],
  },
  {
    slug: "campanula",
    name: "ホタルブクロ属",
    scientific_name: "Campanula",
    description:
      "北半球の温帯に分布する草本の大きな属。園芸ではカンパニュラの名で、フウリンソウなどが栽培される。",
    characteristics: [
      "花は釣り鐘形が多い",
      "花柱の先が3つ以上に分かれる",
      "葉が互い違いにつく",
    ],
  },
  {
    slug: "mazus",
    name: "サギゴケ属",
    scientific_name: "Mazus",
    description:
      "アジアからオセアニアに分布する小さな草本の属。田のあぜや庭に生えるトキワハゼとムラサキサギゴケが身近。",
    characteristics: [
      "花は唇形",
      "下唇に黄色い斑点のある隆起が2本ある",
      "葉が根元に集まるものが多い",
    ],
  },
  {
    slug: "solanum",
    name: "ナス属",
    scientific_name: "Solanum",
    description:
      "世界の熱帯から温帯に分布する非常に大きな属。ナス、トマト、ジャガイモを含む一方、有毒な種も多い。",
    characteristics: [
      "花が星形〜車形に開く",
      "葯が中心に集まり、先の穴から花粉が出る",
      "実は液果になる",
    ],
  },
  {
    slug: "impatiens",
    name: "ツリフネソウ属",
    scientific_name: "Impatiens",
    description:
      "アジアとアフリカの熱帯の山地に特に多い草本の属。花壇のホウセンカやインパチェンスを含む。",
    characteristics: [
      "花の後ろに距がある",
      "茎が水分を多く含む",
      "熟した実がはじけて種子を飛ばす",
    ],
  },
  {
    slug: "trichosanthes",
    name: "カラスウリ属",
    scientific_name: "Trichosanthes",
    description:
      "アジアからオーストラリアに分布するつる植物の属。日本のカラスウリは、夜にレースのような花を開く。",
    characteristics: [
      "花びらの縁が糸状に裂けるものが多い",
      "巻きひげで絡む",
      "夜に花が開くものが多い",
    ],
  },
  {
    slug: "cymbidium",
    name: "シュンラン属",
    scientific_name: "Cymbidium",
    description:
      "アジアからオーストラリアに分布する多年草の属。洋ランのシンビジウムや、日本の林に生えるシュンランを含む。",
    characteristics: [
      "細長い葉が株元から出る",
      "唇弁の形や模様が目立つ",
      "太い根をもつ",
    ],
  },
  {
    slug: "spiranthes",
    name: "ネジバナ属",
    scientific_name: "Spiranthes",
    description:
      "世界の温帯を中心に分布する多年草の属。ネジバナは芝生にも生える、身近な野生ラン。",
    characteristics: [
      "小花が茎にらせん状に並ぶ",
      "花が横を向く",
      "葉が根元に集まるものが多い",
    ],
  },
  {
    slug: "bletilla",
    name: "シラン属",
    scientific_name: "Bletilla",
    description:
      "東アジアなどに分布する多年草の小さな属。丈夫なシランは、日本の庭でよく栽培される。",
    characteristics: [
      "扁平な球茎をもつ",
      "葉に縦のひだがある",
      "唇弁にひだ状の隆起がある",
    ],
  },
  {
    slug: "calanthe",
    name: "エビネ属",
    scientific_name: "Calanthe",
    description:
      "アジアを中心に世界の熱帯から温帯に分布する多年草の属。日本では春に咲くエビネの仲間が栽培され、野生の株は減っている。",
    characteristics: [
      "葉が大きく、縦のひだがある",
      "唇弁が裂けるものが多い",
      "球茎が連なる",
    ],
  },
  {
    slug: "typha",
    name: "ガマ属",
    scientific_name: "Typha",
    description:
      "世界の水辺に広く分布する多年草の属。ソーセージのような穂が目立ち、花粉は生薬の「蒲黄」に使われる。",
    characteristics: [
      "雄花の穂の下に雌花の穂がつく",
      "葉が細長い",
      "熟した穂から綿毛のついた実が飛ぶ",
    ],
  },
  {
    slug: "nelumbo",
    name: "ハス属",
    scientific_name: "Nelumbo",
    description:
      "アジアなどのハスと、北アメリカのキバナハスの2種からなる水生植物の属。地下茎のレンコンと種子が食用になる。",
    characteristics: [
      "葉が水面より高く立つ",
      "葉が水をはじく",
      "蜂の巣状の花托に実が埋まる",
    ],
  },
  {
    slug: "nymphaea",
    name: "スイレン属",
    scientific_name: "Nymphaea",
    description:
      "世界の温帯から熱帯に分布する水生植物の属。日本に自生するのはヒツジグサで、池には園芸品種が多く植えられる。",
    characteristics: [
      "葉が水面に浮かぶ",
      "葉に深い切れ込みがある",
      "花びらが多数ある",
    ],
  },
  {
    slug: "sagittaria",
    name: "オモダカ属",
    scientific_name: "Sagittaria",
    description:
      "アメリカ大陸を中心に世界の水辺に分布する草本の属。正月料理に使うクワイは、オモダカから作られた栽培品種。",
    characteristics: [
      "葉が矢じり形になるものが多い",
      "白い花びらが3枚ある",
      "雄花と雌花が分かれるものが多い",
    ],
  },
  {
    slug: "pontederia",
    name: "ホテイアオイ属",
    scientific_name: "Pontederia",
    description:
      "アメリカ大陸を原産とする水生植物の属。ホテイアオイは水面を覆って増え、各地で侵略的な外来種になっている。以前は Eichhornia に分けられた。",
    characteristics: [
      "水面に浮くか水辺に生える",
      "青紫色の花が穂につく",
      "葉に光沢がある",
    ],
  },
  {
    slug: "dioscorea",
    name: "ヤマノイモ属",
    scientific_name: "Dioscorea",
    description:
      "世界の熱帯を中心に分布するつる植物の属。日本のヤマノイモ（自然薯）のほか、熱帯のヤムイモを含む。オニドコロなど食用にならない種もある。",
    characteristics: [
      "葉はハート形が多い",
      "雌株と雄株に分かれるものが多い",
      "葉のつけ根にむかごをつける種がある",
    ],
  },
  {
    slug: "justicia",
    name: "キツネノマゴ属",
    scientific_name: "Justicia",
    description:
      "世界の熱帯を中心に分布する草本や低木の大きな属。日本では道ばたのキツネノマゴが身近に見られる。",
    characteristics: [
      "花は唇形",
      "雄しべは2本",
      "葉が対生する",
    ],
  },
  {
    slug: "alpinia",
    name: "ハナミョウガ属",
    scientific_name: "Alpinia",
    description:
      "アジアから太平洋の島々に分布する多年草の属。沖縄のゲットウは、葉で餅を包むなど香りを生かして使われる。",
    characteristics: [
      "葉に香りがあるものが多い",
      "茎の先に花の穂がつく",
      "大きな唇弁が目立つ",
    ],
  },
  {
    slug: "hypericum",
    name: "オトギリソウ属",
    scientific_name: "Hypericum",
    description:
      "世界の温帯を中心に分布する草本や低木の属。薬草のオトギリソウや、庭木のキンシバイとビヨウヤナギを含む。",
    characteristics: [
      "黄色い5弁花が多い",
      "雄しべが多数あり、束になる",
      "葉が対生し、透かすと油点が見えるものが多い",
    ],
  },
]
