(() => {
  const items = [
  {
    "id": "article-cfa-dbs-alternative-outline-20261201",
    "title": "日本版DBSの代替運用：新規従事者、施行時の現職者、認定申請で対応を分ける",
    "publisher": "こども家庭庁",
    "publishedAt": "2026-12-01",
    "collectedAt": "2026-12-02",
    "url": "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/4f4713c0-6de4-417c-a2aa-59a33ff8bdf6/fe242784/20261201_policies_child-safety_efforts_koseibouhou_system_05.pdf",
    "sourceLabel": "一次資料・こども家庭庁の代替方策（骨子）",
    "sourceType": "primary",
    "status": "adopted",
    "summary": "こども家庭庁は12月1日、こまもろうシステムを当面使わない場合の代替方策を公表した。法律の施行日は2026年12月25日のまま。新システムの運用までは紙等による手続を検討し、その間の新規従事者・施行時現職者・認定申請の扱いを分ける。犯罪事実確認の申請機能は2028年度初めの稼働が目標で、確定した開始日ではない。",
    "whyImportant": [
      "義務対象事業の新規従事者：当面は「いとま特例」を適用できるようにし、従事開始後に確認する場合も研修や管理職による巡回・声掛け等を求める方針。紙等での具体的な申請手順は検討中（別紙2）。",
      "義務対象事業の施行時現職者：分散申請は原則としてシステム稼働後に開始する方針。開始前も、こども家庭庁が一部の施設・従事者を無作為に選び、学校設置者等が先行して確認する構想。既存の確認期限（2029年12月24日）は延びない（別紙3）。",
      "民間教育保育等の認定申請：施行時点で自治体からの委託等の条件に認定が含まれるなど、特別な事情がある場合は当面個別相談。一般受付は犯罪事実確認の申請機能の稼働時を目途とする方向（別紙4）。",
      "12月10日の施行準備検討会や12月下旬の自治体等向け説明会などで具体化する予定。骨子は施行後の代替運用の方向性を示す資料で、紙による一律の受付開始や申請期限を確定するものではない。"
    ],
    "audience": [
      "学校・保育等の設置者",
      "民間教育保育等事業者",
      "人事・労務担当"
    ],
    "audienceReason": "新規採用、施行時からの在職者、任意の認定申請を分けて、次に確認する手続を絞れる。",
    "categories": [
      "危機管理・コンプライアンス",
      "労務"
    ],
    "relatedTopics": [
      "child-sexual-violence-prevention-dbs"
    ],
    "relatedIssues": [
      "dbs-criminal-check",
      "dbs-prevention-employment",
      "child-dbs-private-provider-recognition"
    ],
    "primarySourceIds": [
      "source-cfa-dbs-alternative-outline-20261201",
      "source-cfa-dbs-alternative-notice-20261201",
      "source-cfa-dbs-alternative-operation-20261120",
      "source-cfa-dbs-order97-20261127"
    ],
    "reformEventId": "child-sexual-violence-prevention-act-2024",
    "whatChanged": "11月20日時点で検討中だった代替方策について、12月1日に公表された骨子を追加。施行日と公布済みの申請書類の見直しは変更なし。"
  }
];
  for (const item of items) {
    const list = window.ARTICLE_DATA;
    const same = list.filter(row => row.id === item.id);
    if (same.length > 1 || (same.length && JSON.stringify(same[0]) !== JSON.stringify(item)) ||
      list.some(row => row.id !== item.id && row.url === item.url)) throw new Error("Conflicting record: "+item.id);
    if (!same.length) window.ARTICLE_DATA = [...list, item];
  }
  const before = {
  "id": "child-sexual-violence-prevention-act-2024",
  "title": "こども性暴力防止法・日本版DBS",
  "eventType": "new_law",
  "lawId": "child-sexual-violence-prevention-act",
  "lawLabel": "こども性暴力防止法",
  "relatedTopics": [
    "child-sexual-violence-prevention-dbs"
  ],
  "effectiveDateStatus": "confirmed",
  "effectiveDates": [
    "2026-12-25"
  ],
  "effectiveDateSourceIds": [
    "source-cfa-child-sexual-violence-guideline-2026",
    "source-cfa-child-sexual-violence-qa-2026",
    "source-cfa-child-sexual-violence-act-portal"
  ],
  "matchSourceIds": [
    "source-cfa-child-sexual-violence-guideline-2026",
    "source-cfa-child-sexual-violence-qa-2026",
    "source-cfa-child-sexual-violence-checklist-2026",
    "source-cfa-child-sexual-violence-act-portal"
  ],
  "sourceIds": [
    "source-cfa-child-sexual-violence-guideline-2026",
    "source-cfa-child-sexual-violence-qa-2026",
    "source-cfa-child-sexual-violence-checklist-2026",
    "source-cfa-child-sexual-violence-act-portal",
    "source-cfa-child-sexual-violence-guideline-20260109",
    "source-cfa-child-safety-cross-guideline-20260821",
    "source-cfa-child-sexual-violence-practice-materials-2026",
    "source-cfa-dbs-order97-20261127",
    "source-cfa-dbs-order97-notice-20261127",
    "source-cfa-dbs-figure54-20261127",
    "source-cfa-dbs-alternative-operation-20261120",
    "source-cfa-dbs-minister-direction-20261118"
  ],
  "articleIds": [
    "article-cfa-child-sexual-violence-prevention-act-2026",
    "article-cfa-child-sexual-violence-practice-materials-2026",
    "article-tmi-child-sexual-violence-overview-2026",
    "article-tmi-child-sexual-violence-scope-2026",
    "article-tmi-child-sexual-violence-certification-2026"
  ],
  "effectiveDate": "2026-12-25",
  "formalSourceIds": [
    "source-cfa-dbs-order97-20261127",
    "source-cfa-dbs-order97-notice-20261127",
    "source-cfa-dbs-alternative-operation-20261120"
  ]
};
  const after = {
  "id": "child-sexual-violence-prevention-act-2024",
  "title": "こども性暴力防止法・日本版DBS",
  "eventType": "new_law",
  "lawId": "child-sexual-violence-prevention-act",
  "lawLabel": "こども性暴力防止法",
  "relatedTopics": [
    "child-sexual-violence-prevention-dbs"
  ],
  "effectiveDateStatus": "confirmed",
  "effectiveDates": [
    "2026-12-25"
  ],
  "effectiveDateSourceIds": [
    "source-cfa-child-sexual-violence-guideline-2026",
    "source-cfa-child-sexual-violence-qa-2026",
    "source-cfa-child-sexual-violence-act-portal"
  ],
  "matchSourceIds": [
    "source-cfa-child-sexual-violence-guideline-2026",
    "source-cfa-child-sexual-violence-qa-2026",
    "source-cfa-child-sexual-violence-checklist-2026",
    "source-cfa-child-sexual-violence-act-portal"
  ],
  "sourceIds": [
    "source-cfa-child-sexual-violence-guideline-2026",
    "source-cfa-child-sexual-violence-qa-2026",
    "source-cfa-child-sexual-violence-checklist-2026",
    "source-cfa-child-sexual-violence-act-portal",
    "source-cfa-child-sexual-violence-guideline-20260109",
    "source-cfa-child-safety-cross-guideline-20260821",
    "source-cfa-child-sexual-violence-practice-materials-2026",
    "source-cfa-dbs-order97-20261127",
    "source-cfa-dbs-order97-notice-20261127",
    "source-cfa-dbs-figure54-20261127",
    "source-cfa-dbs-alternative-operation-20261120",
    "source-cfa-dbs-minister-direction-20261118",
    "source-cfa-dbs-alternative-outline-20261201",
    "source-cfa-dbs-alternative-notice-20261201"
  ],
  "articleIds": [
    "article-cfa-child-sexual-violence-prevention-act-2026",
    "article-cfa-child-sexual-violence-practice-materials-2026",
    "article-tmi-child-sexual-violence-overview-2026",
    "article-tmi-child-sexual-violence-scope-2026",
    "article-tmi-child-sexual-violence-certification-2026",
    "article-cfa-dbs-alternative-outline-20261201"
  ],
  "effectiveDate": "2026-12-25",
  "formalSourceIds": [
    "source-cfa-dbs-order97-20261127",
    "source-cfa-dbs-order97-notice-20261127",
    "source-cfa-dbs-alternative-operation-20261120"
  ]
};
  const stable = v => JSON.stringify(v, (_k, x) => x && typeof x === "object" && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])) : x);
  const events = window.REFORM_EVENT_DATA;
  const found = events.filter(x=>x.id===before.id);
  if (found.length !== 1 || ![stable(before),stable(after)].includes(stable(found[0]))) throw new Error("Unexpected DBS event baseline");
  window.REFORM_EVENT_DATA = events.map(x=>x.id===before.id?after:x);

})();
