(() => {
  const rows = [
  {
    "id": "update-ai-ip-principle-code-filings-confirmed-20261110",
    "headline": "生成AI知財プリンシプル・コード：受付開始後の受入れと届出事例",
    "source": "source-scconsulting-ai-principle-code-filing-20261110",
    "sourceIds": [
      "source-sbintuitions-ai-principle-code-disclosure-20261130",
      "source-scconsulting-ai-principle-code-filing-20261110"
    ],
    "articleIds": [
      "article-sbintuitions-ai-principle-code-disclosure-20261130"
    ],
    "publishedAt": "2026-11-10",
    "type": "summary-update",
    "typeLabel": "運用更新",
    "summary": "10月26日開始と案内されていた受入れ届出について、SCコンサルティングは11月10日に届出を行ったと公表した。SB Intuitionsは10月26日制定の自社ページでコードの受入れを表明している。",
    "whatChanged": "受付の事前案内に加え、開始予定日以降に事業者が受入れ表明・届出を実施したことを当事者資料で確認した。",
    "affectedTopics": [
      "generative-ai-ip-principle-code"
    ],
    "affectedIssues": [
      {
        "topic": "generative-ai-ip-principle-code",
        "issue": "ai-ip-code-acceptance",
        "before": "9月時点では、10月26日の受付開始日と様式の公表までを確認。",
        "after": "事業者による受入れの公表と、11月10日の届出の公表を確認。"
      }
    ],
    "before": "9月8日に10月26日の受付開始日と届出様式が案内された。",
    "after": "受付開始予定日を過ぎ、受入れ方針の開示と実際の届出事例を確認できる。",
    "keyPoints": [
      "SB Intuitionsは対象モデルや権利者・利用者からの照会への対応を自社サイトで公開した。",
      "SCコンサルティングは11月10日の届出を自身のサイトで公表した。",
      "官公庁の届出事業者一覧の最新件数は今回確認していない。"
    ],
    "importance": "重要",
    "tags": [
      "AI・デジタル",
      "知的財産"
    ],
    "confidence": "fact"
  }
];
  for (const row of rows) {
    const list = window.UPDATE_DATA || [];
    const existing = list.filter(x => x.id === row.id);
    if (existing.length > 1 || (existing.length && JSON.stringify(existing[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!existing.length) window.UPDATE_DATA = [...list, row];
  }
})();
