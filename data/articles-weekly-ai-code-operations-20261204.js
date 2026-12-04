(() => {
  const rows = [
  {
    "id": "article-sbintuitions-ai-principle-code-disclosure-20261130",
    "title": "生成AI知財プリンシプル・コード：事業者の受入れ開示と届出の実例",
    "publisher": "SB Intuitions株式会社",
    "author": "SB Intuitions株式会社",
    "publishedAt": "2026-11-30",
    "collectedAt": "2026-12-04",
    "url": "https://www.sbintuitions.co.jp/principles-code/",
    "sourceType": "primary",
    "sourceLabel": "一次資料・事業者の開示（11月30日改訂版）",
    "status": "adopted",
    "summary": "生成AI知財プリンシプル・コードは、10月26日の受付開始日を待つ段階から、事業者が受入れや届出を公表する段階に進んだ。SB Intuitionsは10月26日制定・11月30日改訂のページで、コードの受入れ、対象モデル、開示要求への対応を公表した。SCコンサルティングは11月10日に届出を行ったと同日付の告知で公表している。",
    "whyImportant": [
      "SB Intuitionsの開示ページには、対象モデルの概要、知財保護措置、照会窓口がある。権利者と生成AI利用者では何について回答するかが分けて書かれている。",
      "事業者自身の開示や届出の事例であり、行政が開示内容を審査・認定したという意味ではない。個別事業者の運用をコード全体の一律の要件としない。",
      "官公庁の受付案内と届出事業者一覧の直接表示を確認できなかったため、本稿では最新の全届出件数や提出先の詳細を示さない。"
    ],
    "audience": [
      "生成AIサービスの法務・知財担当",
      "調達・ベンダー管理担当"
    ],
    "audienceReason": "予定の説明に加え、事業者が自社サイトで対象モデルや照会窓口をどのように公表しているかを実例で確認できる。",
    "categories": [
      "AI・デジタル",
      "知的財産"
    ],
    "relatedTopics": [
      "generative-ai-ip-principle-code"
    ],
    "relatedIssues": [
      "ai-ip-code-acceptance",
      "ai-ip-code-rightsholder",
      "ai-ip-code-user-inquiry"
    ],
    "primarySourceIds": [
      "source-sbintuitions-ai-principle-code-disclosure-20261130",
      "source-scconsulting-ai-principle-code-filing-20261110"
    ],
    "legacyReformInference": false,
    "whatChanged": "公式コードの内容変更ではなく、当事者の受入れ開示・届出実例を確認した。9月の案内は当時の経緯として残す。"
  }
];
  for (const row of rows) {
    const list = window.ARTICLE_DATA || [];
    const existing = list.filter(x => x.id === row.id);
    if (existing.length > 1 || (existing.length && JSON.stringify(existing[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!existing.length) window.ARTICLE_DATA = [...list, row];
  }
})();
