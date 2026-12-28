window.ARTICLE_DATA.push(...[
  {
    "id": "article-nta-art-depreciation-20261225",
    "title": "美術品等の減価償却資産判定：取得価額基準を100万円から200万円へ、2027年1月1日適用",
    "url": "https://www.nta.go.jp/law/tsutatsu/kihon/hojin/kaisei/261225/index.htm",
    "publisher": "国税庁",
    "publishedAt": "2026-12-25",
    "collectedAt": "2026-12-28",
    "sourceType": "primary",
    "sourceLabel": "一次資料・法人税及び所得税基本通達／新旧対照表",
    "status": "adopted",
    "relatedTopics": [],
    "relatedIssues": [],
    "summary": "国税庁は12月25日、法人税基本通達7-1-1及び所得税基本通達2-14を改正し、美術品等の減価償却資産に該当するかを判断する取得価額の基準を1点100万円から200万円に引き上げた。原則として2027年1月1日以後に取得する美術品等に適用し、既存資産には一定の経過的取扱いを設けた。",
    "whyImportant": [
      "歴史的・希少価値があり代替できない古美術品等は引き続き減価償却資産に該当しない。その他の美術品等は1点200万円以上なら原則非償却（明らかに価値が減少するものを除く）、200万円未満なら原則減価償却資産（明らかに価値が減少しないものを除く）と判定する。取得価額は直ちに全額の損金・必要経費算入を認める基準ではない。",
      "法人は2027年1月1日より前に取得した資産について原則旧取扱いを継続。ただし、新取扱いにより減価償却資産となり、同日以後最初に開始する事業年度（適用初年度）に事業供用しているものを同年度から減価償却資産として扱うことを認める。注記では当該年度開始日に取得・事業供用したものとすることができる。",
      "個人の所得税では2027年1月1日に保有する取得価額1点100万円以上の対象美術品等を同日から減価償却資産として扱うことを認め、減価償却規定の適用に当たって同日に取得・事業供用したものとする。法人の事業年度基準と混同しない。",
      "意見公募結果は、取得日の差による費用化の不均衡に配慮し経過的取扱いを設けた一方、適用初年度後に任意に切り替えることは認めない考え方を示す。固定資産台帳、取得価額、事業供用状況、資産の性質を確認して、当初適用を検討する必要がある。"
    ],
    "primarySourceIds": [
      "source-nta-corporate-art-depreciation-20261225",
      "source-nta-income-art-depreciation-20261225",
      "source-nta-art-depreciation-comments-20261225"
    ],
    "whatChanged": "確定した法令解釈通達の金額基準、原則適用日、法人と個人それぞれの経過的取扱いを登録。法律そのものの改正や一律の即時費用化ではない。",
    "categories": [
      "商事・取引",
      "会社法・ガバナンス"
    ],
    "audience": [
      "経理・財務担当",
      "企業法務",
      "税務担当",
      "個人事業主"
    ],
    "audienceReason": "新基準と既存資産の経過措置を区別し、資産計上・償却の判断を確認するため。",
    "reformEventId": "art-depreciation-tax-ruling-2026",
    "reformStageAtPublication": "finalized_pending",
    "reformStageSourceIds": [
      "source-nta-corporate-art-depreciation-20261225",
      "source-nta-income-art-depreciation-20261225"
    ]
  },
  {
    "id": "article-cryptrec-pqc-list-20261225",
    "title": "政府調達のCRYPTREC暗号リストを全面改定：耐量子暗号に署名方式を追加、Category 3以上を推奨",
    "url": "https://www.cryptrec.go.jp/list/cryptrec-ls-0001-2026.pdf",
    "publisher": "デジタル庁・総務省・経済産業省",
    "publishedAt": "2026-12-25",
    "collectedAt": "2026-12-28",
    "sourceType": "primary",
    "sourceLabel": "一次資料・CRYPTREC暗号リスト改定版／旧版",
    "status": "adopted",
    "relatedTopics": [
      "cyber-supply-chain"
    ],
    "relatedIssues": [
      "cyber-vendor-selection",
      "cyber-contract"
    ],
    "summary": "デジタル庁・総務省・経済産業省は12月25日、電子政府の調達で参照するCRYPTREC暗号リスト（LS-0001-2026）の全面改定版を公表した。2026年3月版の表2（耐量子計算機暗号リスト）では署名の掲載がなかったが、改定版ではML-DSA、SLH-DSA等の署名方式、暗号利用モード・認証暗号等を追加し、Category 3以上を推奨する。",
    "whyImportant": [
      "新旧版の表2を比較すると、ML-KEM-768・1024の鍵共有に加え、ML-DSA-44・65・87とSLH-DSAの所定のパラメータが署名として収録された。Camellia、SHAKE、暗号利用モード、メッセージ認証コード、認証暗号も表2の掲載範囲を拡大。従来の現行暗号リスト（表1）は別に残る。",
      "表2冒頭はCategory 3以上の利用を推奨する。ML-DSA-44も掲載するが、注2-3では可能な限りML-DSA-65又は87を推奨し、長期保護が必要な用途では強く推奨する。単に掲載されていることと、全ての用途で優先して使うことを区別する。",
      "表2の暗号利用モードやメッセージ認証コードは注2-6等の組合せ条件がある。鍵長選択については設定基準があり、表2の公開鍵暗号には当面その設定基準を適用しない旨を冒頭注2で明記。アルゴリズム名だけで適合性を判断できない。",
      "政府機関等の統一基準では使用する暗号・電子署名のアルゴリズムと鍵長及び安全なプロトコルの選択に電子政府推奨暗号リストを参照する。政府調達や長期保護が必要なシステムの調達仕様・委託契約の点検に有用だが、今回の公表自体が民間全社に一律のPQC移行義務や即時の現行暗号廃止を課すものではない。"
    ],
    "primarySourceIds": [
      "source-cryptrec-list-20261225",
      "source-cryptrec-list-20260330",
      "source-cryptrec-list-portal"
    ],
    "whatChanged": "3月版のPQC表2と12月25日改定版を比較し、署名等の追加、セキュリティカテゴリの推奨、利用条件を収録。テーマ全体の検証日は変更しない。",
    "categories": [
      "情報セキュリティ",
      "契約"
    ],
    "audience": [
      "情報セキュリティ・システム管理",
      "政府調達担当",
      "ITベンダー",
      "企業法務"
    ],
    "audienceReason": "調達要件、契約上のセキュリティ仕様、長期保護データの暗号選定を確認するため。",
    "legacyReformInference": false
  }
]);
