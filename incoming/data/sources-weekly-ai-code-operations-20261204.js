(() => {
  const rows = [
  {
    "id": "source-sbintuitions-ai-principle-code-disclosure-20261130",
    "title": "SB Intuitions「プリンシプル・コードについて」",
    "type": "company_notice",
    "typeLabel": "一次資料・事業者の開示",
    "authority": "SB Intuitions株式会社",
    "publishedAt": "2026-10-26",
    "url": "https://www.sbintuitions.co.jp/principles-code/",
    "importance": "高",
    "whyImportant": "2026年10月26日制定、11月30日最終改訂。コードを受け入れるモデルの範囲、モデル情報・知財保護措置の資料、権利者と利用者それぞれの開示要求への対応と窓口を公表している。",
    "topics": [
      "generative-ai-ip-principle-code"
    ]
  },
  {
    "id": "source-scconsulting-ai-principle-code-filing-20261110",
    "title": "SCコンサルティング「プリンシプル・コード」の届出公表",
    "type": "company_notice",
    "typeLabel": "一次資料・事業者による届出公表",
    "authority": "株式会社SCコンサルティング",
    "publishedAt": "2026-11-10",
    "url": "https://sc-consulting.co.jp/release/ai-principle-code-todokede-2026",
    "importance": "高",
    "whyImportant": "11月10日に受入れを知的財産戦略推進事務局へ届け出たと、当事者が同日付のお知らせで公表している。",
    "topics": [
      "generative-ai-ip-principle-code"
    ]
  }
];
  for (const row of rows) {
    const list = window.SOURCE_DATA || [];
    const existing = list.filter(x => x.id === row.id);
    if (existing.length > 1 || (existing.length && JSON.stringify(existing[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!existing.length) window.SOURCE_DATA = [...list, row];
  }
})();
