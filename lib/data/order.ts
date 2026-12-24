/** 目の説明。APG IV を基本に系統順で並べる。family_ids は lib/data/family.ts の ID */
export const orders: Order[] = [
  {
    slug: "cycadales",
    name: "ソテツ目",
    scientific_name: "Cycadales",
    group: "gymnosperms",
    family_ids: [90],
    description:
      "恐竜の時代に栄えた裸子植物の生き残り。現在は熱帯から亜熱帯に分布し、日本ではソテツだけが自生する。",
    characteristics: [
      "大きな羽状の葉が幹の先に集まる",
      "雌株と雄株に分かれる",
      "花粉の中で泳ぐ精子ができる",
    ],
  },
  {
    slug: "ginkgoales",
    name: "イチョウ目",
    scientific_name: "Ginkgoales",
    group: "gymnosperms",
    family_ids: [5],
    description:
      "かつては世界に広がっていた裸子植物の目。現存するのはイチョウ1種だけで、街路樹として各地に植えられる。",
    characteristics: [
      "扇形の葉をもつ",
      "葉脈が二又に分かれる",
      "雌株と雄株に分かれる",
    ],
  },
  {
    slug: "pinales",
    name: "マツ目",
    scientific_name: "Pinales",
    group: "gymnosperms",
    family_ids: [8],
    description:
      "球果（松ぼっくり）をつける針葉樹の目。このサイトではマツ科だけを含める見方をとるが、ヒノキ科やマキ科などもまとめて広くマツ目とする分類もある。",
    characteristics: [
      "葉は針状か線形",
      "球果の鱗片に種子が2つずつつく",
      "北半球の冷涼な地域に多い",
    ],
  },
  {
    slug: "araucariales",
    name: "ナンヨウスギ目",
    scientific_name: "Araucariales",
    group: "gymnosperms",
    family_ids: [58],
    description:
      "南半球に種類の多い針葉樹の目。ナンヨウスギ科とマキ科からなり、日本にはイヌマキなどマキ科の樹木が自生する。広い意味のマツ目に含める分類もある。",
    characteristics: [
      "常緑の樹木",
      "葉は鱗片状から幅のある線形までさまざま",
      "マキ科は肉質の部分をもつ種子をつける",
    ],
  },
  {
    slug: "cupressales",
    name: "ヒノキ目",
    scientific_name: "Cupressales",
    group: "gymnosperms",
    family_ids: [7, 89, 17],
    description:
      "ヒノキ科、コウヤマキ科、イチイ科を含む針葉樹の目。スギやヒノキなど、日本の林業と建築を支えてきた樹木が多い。広い意味のマツ目に含める分類もある。",
    characteristics: [
      "葉は鱗片状・針状・線形とさまざま",
      "イチイ科は球果のかわりに仮種皮に包まれた種子をつける",
      "材の利用価値が高い種が多い",
    ],
  },
  {
    slug: "nymphaeales",
    name: "スイレン目",
    scientific_name: "Nymphaeales",
    group: "magnoliids",
    family_ids: [106],
    description:
      "被子植物の中で、ごく早い時期に分かれた系統の一つ。水中や水面で暮らす草本からなる。",
    characteristics: [
      "水生の草本",
      "葉が水面に浮かぶものが多い",
      "花の各部分がらせん状に多数並ぶものがある",
    ],
  },
  {
    slug: "austrobaileyales",
    name: "アウストロバイレヤ目",
    scientific_name: "Austrobaileyales",
    group: "magnoliids",
    family_ids: [45],
    description:
      "スイレン目に続いて早くに分かれた被子植物の系統。日本ではマツブサ科のシキミやサネカズラが見られる。",
    characteristics: [
      "樹木やつる植物",
      "精油を含み香りがあるものが多い",
      "花びらと萼の区別がはっきりしない",
    ],
  },
  {
    slug: "chloranthales",
    name: "センリョウ目",
    scientific_name: "Chloranthales",
    group: "magnoliids",
    family_ids: [53],
    description:
      "センリョウ科だけからなる小さな目。日本では正月飾りのセンリョウや、林の下に咲くヒトリシズカが知られる。",
    characteristics: [
      "葉が対生する",
      "花が小さく花びらがない",
      "茎の節がふくらむ",
    ],
  },
  {
    slug: "piperales",
    name: "コショウ目",
    scientific_name: "Piperales",
    group: "magnoliids",
    family_ids: [20],
    description:
      "モクレン類の一員で、草本やつる植物が多い目。香辛料のコショウのほか、日本ではドクダミやカンアオイの仲間を含む。",
    characteristics: [
      "草本やつる植物が多い",
      "葉はハート形が多い",
      "小さな花が穂に集まるものがある",
    ],
  },
  {
    slug: "laurales",
    name: "クスノキ目",
    scientific_name: "Laurales",
    group: "magnoliids",
    family_ids: [48, 3],
    description:
      "モクレン類の一員で、主に樹木からなる目。照葉樹林をつくるクスノキ科の木や、冬に咲くロウバイを含む。",
    characteristics: [
      "精油を含み香りがあるものが多い",
      "葉に鋸歯がないものが多い",
      "葯が弁のように開くものがある",
    ],
  },
  {
    slug: "magnoliales",
    name: "モクレン目",
    scientific_name: "Magnoliales",
    group: "magnoliids",
    family_ids: [13],
    description:
      "大きな花をもつ樹木の多い、モクレン類の目。モクレン科のほか、香辛料のナツメグや果物のバンレイシの仲間を含む。",
    characteristics: [
      "葉が互い違いにつく",
      "花びらと萼の区別がはっきりしないものがある",
      "多数の雄しべをもつ",
    ],
  },
  {
    slug: "alismatales",
    name: "オモダカ目",
    scientific_name: "Alismatales",
    group: "monocots",
    family_ids: [54, 107],
    description:
      "単子葉植物の中で早くに分かれた目。水辺や水中に生える草が多く、サトイモ科や海草のアマモの仲間も含む。",
    characteristics: [
      "水辺や湿地に生えるものが多い",
      "花びらは3枚か、目立たない",
      "サトイモ科は仏炎苞をもつ",
    ],
  },
  {
    slug: "dioscoreales",
    name: "ヤマノイモ目",
    scientific_name: "Dioscoreales",
    group: "monocots",
    family_ids: [109],
    description:
      "ヤマノイモ科を中心とした単子葉植物の目。つる植物が多い一方、葉緑素をもたないヒナノシャクジョウの仲間も含む。",
    characteristics: [
      "つる性の草本が多い",
      "葉は網目状の脈をもつものがある",
      "地下に芋をつくるものが多い",
    ],
  },
  {
    slug: "liliales",
    name: "ユリ目",
    scientific_name: "Liliales",
    group: "monocots",
    family_ids: [22, 26, 113],
    description:
      "ユリやカタクリ、チューリップなど、花の美しい草本の多い目。かつてはネギやアヤメの仲間も含めたが、それらは現在キジカクシ目に置かれる。",
    characteristics: [
      "花被片が6枚のものが多い",
      "鱗茎や根茎をもつものが多い",
      "蜜腺が花被片の基部にあるものが多い",
    ],
  },
  {
    slug: "asparagales",
    name: "キジカクシ目",
    scientific_name: "Asparagales",
    group: "monocots",
    family_ids: [27, 37, 38, 68, 103],
    description:
      "単子葉植物で最も種類の多い目。ラン科、アヤメ科、ヒガンバナ科などを含み、観賞用の花や野菜も多い。",
    characteristics: [
      "花被片が6枚のものが多い",
      "球根や根茎をもつものが多い",
      "葉が根元から出るものが多い",
    ],
  },
  {
    slug: "arecales",
    name: "ヤシ目",
    scientific_name: "Arecales",
    group: "monocots",
    family_ids: [91],
    description:
      "ヤシ科を中心とした単子葉植物の目。熱帯を代表する樹木が多く、食料や油、繊維の材料として利用される。",
    characteristics: [
      "幹が枝分かれしないものが多い",
      "葉は大きな羽状か扇形",
      "小花が大きな花序に集まる",
    ],
  },
  {
    slug: "commelinales",
    name: "ツユクサ目",
    scientific_name: "Commelinales",
    group: "monocots",
    family_ids: [12, 108],
    description:
      "ツユクサ科やミズアオイ科などを含む単子葉植物の目。道ばたのツユクサから水面に浮くホテイアオイまで、湿った場所を好む草が多い。",
    characteristics: [
      "草本が多い",
      "青や紫の花をつけるものが多い",
      "花が短い時間でしぼむものが多い",
    ],
  },
  {
    slug: "zingiberales",
    name: "ショウガ目",
    scientific_name: "Zingiberales",
    group: "monocots",
    family_ids: [111],
    description:
      "熱帯を中心に分布する大型草本の目。ショウガやウコンのほか、バナナやカンナの仲間を含む。",
    characteristics: [
      "大きな葉をもつ",
      "葉の鞘が重なって茎のように見えるものが多い",
      "花が左右対称か非対称になる",
    ],
  },
  {
    slug: "poales",
    name: "イネ目",
    scientific_name: "Poales",
    group: "monocots",
    family_ids: [21, 104],
    description:
      "イネ科、カヤツリグサ科、ガマ科などを含む単子葉植物の目。米や麦などの穀物があり、草原や湿地の風景もつくる。",
    characteristics: [
      "葉が細長い",
      "花が小さく目立たないものが多い",
      "風で花粉を運ぶものが多い",
    ],
  },
  {
    slug: "ranunculales",
    name: "キンポウゲ目",
    scientific_name: "Ranunculales",
    group: "basal-eudicots",
    family_ids: [25, 18, 42, 83],
    description:
      "真正双子葉植物の中で早くに分かれた目。春の山野草が多く、ケシ科やメギ科、つる植物のアケビ科を含む。有毒な種も多い。",
    characteristics: [
      "多数の雄しべをもつものが多い",
      "萼片が花びらのように色づくものがある",
      "アルカロイドを含むものが多い",
    ],
  },
  {
    slug: "proteales",
    name: "ヤマモガシ目",
    scientific_name: "Proteales",
    group: "basal-eudicots",
    family_ids: [29, 105],
    description:
      "見た目の異なる植物が、DNAの研究で近縁とわかった目。街路樹のプラタナスと水草のハス、南半球に多いヤマモガシ科が含まれる。",
    characteristics: [
      "樹木から水生植物まで姿がさまざま",
      "アワブキ科を含める分類がある",
      "科どうしの外見の共通点は少ない",
    ],
  },
  {
    slug: "buxales",
    name: "ツゲ目",
    scientific_name: "Buxales",
    group: "basal-eudicots",
    family_ids: [56],
    description:
      "ツゲ科を中心とした小さな目。生垣に使うツゲや、地面を覆うフッキソウを含む。",
    characteristics: [
      "常緑のものが多い",
      "花は小さく花びらがない",
      "雄花と雌花が分かれる",
    ],
  },
  {
    slug: "saxifragales",
    name: "ユキノシタ目",
    scientific_name: "Saxifragales",
    group: "basal-eudicots",
    family_ids: [28, 49, 87, 77, 50, 40, 70],
    description:
      "樹木から多肉植物まで、姿の異なる科が集まる目。DNAの研究によってまとめられ、カツラやマンサク、ボタン、ベンケイソウの仲間を含む。",
    characteristics: [
      "樹木・草本・多肉植物がそろう",
      "雌しべの先が分かれているものが多い",
      "科どうしの外見の共通点は少ない",
    ],
  },
  {
    slug: "caryophyllales",
    name: "ナデシコ目",
    scientific_name: "Caryophyllales",
    group: "basal-eudicots",
    family_ids: [36, 72, 95, 92, 93, 94],
    description:
      "乾燥地や塩分の多い土地に適応した種の多い目。ナデシコやタデ、ホウレンソウのほか、サボテンや食虫植物のモウセンゴケも含む。",
    characteristics: [
      "草本や多肉植物が多い",
      "赤い色素のベタレインをもつ科が多い",
      "道ばたの雑草も多い",
    ],
  },
  {
    slug: "vitales",
    name: "ブドウ目",
    scientific_name: "Vitales",
    group: "rosids",
    family_ids: [88],
    description:
      "ブドウ科だけからなる目。バラ類の近くで早くに分かれた系統で、つる植物が多い。",
    characteristics: [
      "巻きひげをもつものが多い",
      "巻きひげや花序が葉と向かい合ってつく",
      "実は液果になる",
    ],
  },
  {
    slug: "celastrales",
    name: "ニシキギ目",
    scientific_name: "Celastrales",
    group: "rosids",
    family_ids: [64],
    description:
      "ニシキギ科を中心とした目。樹木やつる植物のほか、湿地に咲くウメバチソウも含む。",
    characteristics: [
      "花が小さいものが多い",
      "花の中心に花盤をもつものが多い",
      "仮種皮のある種子をつけるものがある",
    ],
  },
  {
    slug: "oxalidales",
    name: "カタバミ目",
    scientific_name: "Oxalidales",
    group: "rosids",
    family_ids: [73],
    description:
      "カタバミ科のほか、熱帯に多い樹木の科を含む目。日本では道ばたのカタバミが身近な代表。",
    characteristics: [
      "複葉をもつものが多い",
      "花びらは5枚が多い",
      "果物のゴレンシ（スターフルーツ）を含む",
    ],
  },
  {
    slug: "malpighiales",
    name: "キントラノオ目",
    scientific_name: "Malpighiales",
    group: "rosids",
    family_ids: [30, 11, 81, 112],
    description:
      "スミレ、ヤナギ、トウダイグサ、オトギリソウなどの科を含む大きな目。形だけでは近さがわかりにくく、DNAの研究でまとめられた。",
    characteristics: [
      "草本から高木まで姿がさまざま",
      "熱帯に種類が多い",
      "3つに分かれる雌しべや実をもつものが多い",
    ],
  },
  {
    slug: "fabales",
    name: "マメ目",
    scientific_name: "Fabales",
    group: "rosids",
    family_ids: [10],
    description:
      "マメ科を中心とした目。マメ科は食料や飼料、緑肥として重要で、根に共生する根粒菌が窒素を取り込む。",
    characteristics: [
      "マメ科は豆のさやをつける",
      "複葉をもつものが多い",
      "蝶のような形の花が多い",
    ],
  },
  {
    slug: "rosales",
    name: "バラ目",
    scientific_name: "Rosales",
    group: "rosids",
    family_ids: [1, 4, 62, 76],
    description:
      "バラ科のほか、ニレ科、アサ科、クワ科などを含む目。サクラやリンゴなど花と果物で親しまれる木から、ケヤキのような街路樹まで幅広い。",
    characteristics: [
      "葉のつけ根に托葉をもつものが多い",
      "バラ科は目立つ花で虫を呼ぶ",
      "ニレ科などは小さな花の花粉を風で飛ばす",
    ],
  },
  {
    slug: "fagales",
    name: "ブナ目",
    scientific_name: "Fagales",
    group: "rosids",
    family_ids: [6, 55, 74, 75],
    description:
      "温帯の森をつくる樹木の多い目。どんぐりのなるブナ科や、シラカンバのカバノキ科、クルミ科などを含む。",
    characteristics: [
      "樹木からなる",
      "小さな花が穂に集まるものが多い",
      "風で花粉を運ぶものが多い",
    ],
  },
  {
    slug: "cucurbitales",
    name: "ウリ目",
    scientific_name: "Cucurbitales",
    group: "rosids",
    family_ids: [102],
    description:
      "ウリ科やシュウカイドウ科（ベゴニアの仲間）などを含む目。キュウリやカボチャなど、重要な作物が多い。",
    characteristics: [
      "雄花と雌花が分かれるものが多い",
      "ウリ科は巻きひげをもつ",
      "子房が花びらの下にあるものが多い",
    ],
  },
  {
    slug: "geraniales",
    name: "フウロソウ目",
    scientific_name: "Geraniales",
    group: "rosids",
    family_ids: [51],
    description:
      "フウロソウ科を中心とした目。日本では野草のゲンノショウコや、鉢花のゼラニウムが身近に見られる。",
    characteristics: [
      "花びらは5枚が多い",
      "葉が裂けるものが多い",
      "実が裂けて種子を散らすものが多い",
    ],
  },
  {
    slug: "myrtales",
    name: "フトモモ目",
    scientific_name: "Myrtales",
    group: "rosids",
    family_ids: [67, 63],
    description:
      "熱帯に種類の多い目。ユーカリやフトモモの仲間のほか、日本ではミソハギ科とアカバナ科の植物がよく見られる。",
    characteristics: [
      "葉に鋸歯がないものが多い",
      "葉が対生するものが多い",
      "萼が筒状になるものが多い",
    ],
  },
  {
    slug: "crossosomatales",
    name: "クロッソソマ目",
    scientific_name: "Crossosomatales",
    group: "rosids",
    family_ids: [46],
    description:
      "キブシ科やミツバウツギ科などからなる小さな目。DNAの研究でまとめられ、日本では早春に咲くキブシが知られる。",
    characteristics: [
      "樹木からなる",
      "少数の小さな科からなる",
      "花が房や穂になるものが多い",
    ],
  },
  {
    slug: "sapindales",
    name: "ムクロジ目",
    scientific_name: "Sapindales",
    group: "rosids",
    family_ids: [2, 80, 82, 78],
    description:
      "カエデのムクロジ科、ウルシ科、ミカン科、センダン科などを含む、樹木の多い目。果物や香辛料、塗料、木材に利用される。",
    characteristics: [
      "樹木が多い",
      "羽状複葉をもつものが多い",
      "花に蜜を出す花盤をもつものが多い",
    ],
  },
  {
    slug: "malvales",
    name: "アオイ目",
    scientific_name: "Malvales",
    group: "rosids",
    family_ids: [66, 43],
    description:
      "アオイ科やジンチョウゲ科などを含む目。ワタやカカオのほか、和紙の原料になるミツマタも含む。",
    characteristics: [
      "樹皮の繊維が丈夫なものが多い",
      "アオイ科は雄しべが多い",
      "星形の毛をもつものがある",
    ],
  },
  {
    slug: "brassicales",
    name: "アブラナ目",
    scientific_name: "Brassicales",
    group: "rosids",
    family_ids: [34],
    description:
      "アブラナ科のほか、パパイヤ科やフウチョウボク科を含む目。キャベツやダイコン、ワサビなど野菜が多い。",
    characteristics: [
      "辛味のもとになる成分を含むものが多い",
      "アブラナ科は4枚の花びらが十字形に並ぶ",
      "草本が多い",
    ],
  },
  {
    slug: "cornales",
    name: "ミズキ目",
    scientific_name: "Cornales",
    group: "asterids",
    family_ids: [24, 15],
    description:
      "キク類の中で早くに分かれた目。ハナミズキのミズキ科と、アジサイ科を含む。",
    characteristics: [
      "葉が対生するものが多い",
      "花の周りの萼や苞が目立つものがある",
      "小花が集まって咲くものが多い",
    ],
  },
  {
    slug: "ericales",
    name: "ツツジ目",
    scientific_name: "Ericales",
    group: "asterids",
    family_ids: [44, 14, 31, 65, 39, 47, 61, 79, 101],
    description:
      "ツツジ、ツバキ、サクラソウ、カキノキなどの科を含む大きな目。庭木や鉢花のほか、茶や果物になる植物も多い。",
    characteristics: [
      "樹木から草本まで姿がさまざま",
      "花びらが合着するものと離れるものがある",
      "菌類と結びついて育つ科がある",
    ],
  },
  {
    slug: "garryales",
    name: "ガリア目",
    scientific_name: "Garryales",
    group: "asterids",
    family_ids: [60],
    description:
      "アオキの仲間のガリア科と、トチュウ科からなる小さな目。日本では林の下に生えるアオキがよく見られる。",
    characteristics: [
      "樹木からなる",
      "雌株と雄株に分かれる",
      "花が小さく目立たない",
    ],
  },
  {
    slug: "gentianales",
    name: "リンドウ目",
    scientific_name: "Gentianales",
    group: "asterids",
    family_ids: [19, 71, 85],
    description:
      "リンドウ科、アカネ科、キョウチクトウ科などを含む目。コーヒーノキや薬用植物がある一方、有毒な種も多い。",
    characteristics: [
      "葉が対生するものが多い",
      "花びらが合着する",
      "つぼみの花びらがねじれて重なるものが多い",
    ],
  },
  {
    slug: "boraginales",
    name: "ムラサキ目",
    scientific_name: "Boraginales",
    group: "asterids",
    family_ids: [97, 52],
    description:
      "ムラサキ科と、その近縁の科を含む目。ネモフィラの仲間はハゼリソウ科として分けることも、ムラサキ科に含めることもある。",
    characteristics: [
      "花が5つに裂けるものが多い",
      "花の穂がくるりと巻くものが多い",
      "葉や茎に硬い毛をもつものが多い",
    ],
  },
  {
    slug: "solanales",
    name: "ナス目",
    scientific_name: "Solanales",
    group: "asterids",
    family_ids: [100, 96],
    description:
      "ナス科とヒルガオ科などを含む目。トマトやジャガイモ、サツマイモなどの作物と、観賞用のアサガオがある。",
    characteristics: [
      "花びらが合着する",
      "葉が互い違いにつくものが多い",
      "アルカロイドを含むものが多い",
    ],
  },
  {
    slug: "lamiales",
    name: "シソ目",
    scientific_name: "Lamiales",
    group: "asterids",
    family_ids: [32, 16, 23, 69, 86, 99, 110],
    description:
      "シソ科、モクセイ科、オオバコ科などを含む大きな目。香りのよいハーブや、キンモクセイなどの庭木が知られる。",
    characteristics: [
      "葉が対生するものが多い",
      "唇形の花が多い",
      "雄しべが2本か4本のものが多い",
    ],
  },
  {
    slug: "aquifoliales",
    name: "モチノキ目",
    scientific_name: "Aquifoliales",
    group: "asterids",
    family_ids: [59],
    description:
      "モチノキ科を中心とした目。日本では庭木のモチノキのほか、葉の上に花が咲くハナイカダもこの仲間に含まれる。",
    characteristics: [
      "樹木が多い",
      "花は小さい",
      "雌株と雄株に分かれるものが多い",
    ],
  },
  {
    slug: "asterales",
    name: "キク目",
    scientific_name: "Asterales",
    group: "asterids",
    family_ids: [9, 98],
    description:
      "キク科とキキョウ科などを含む目。キク科は植物の中でも最大級の科で、道ばたから高山まで広く見られる。",
    characteristics: [
      "草本が多い",
      "花びらが合着するものが多い",
      "雄しべの葯が花柱を囲み、花粉を押し出すものが多い",
    ],
  },
  {
    slug: "apiales",
    name: "セリ目",
    scientific_name: "Apiales",
    group: "asterids",
    family_ids: [41, 35, 84],
    description:
      "セリ科、ウコギ科、トベラ科などを含む目。ニンジンやセロリ、ウドなど、香りのある野菜や山菜が多い。",
    characteristics: [
      "小花が傘状に集まるものが多い",
      "香りや樹脂を含むものが多い",
      "葉柄の根元が広がるものが多い",
    ],
  },
  {
    slug: "dipsacales",
    name: "マツムシソウ目",
    scientific_name: "Dipsacales",
    group: "asterids",
    family_ids: [57, 33],
    description:
      "スイカズラ科とレンプクソウ科からなる目。タニウツギやガマズミなど、野山や庭で見られる低木が多い。",
    characteristics: [
      "葉が対生するものが多い",
      "花びらが合着する",
      "子房が花びらの下にある",
    ],
  },
]
