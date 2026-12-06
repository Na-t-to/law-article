(() => {
  const rows = [
  {
    "id": "source-fsa-startup-lending-draft-20261204",
    "title": "スタートアップ企業向け融資の持続的・安定的な発展に向けた考え方（案）",
    "type": "guideline",
    "typeLabel": "行政資料・意見募集案",
    "authority": "金融庁",
    "publishedAt": "2026-12-04",
    "url": "https://www.fsa.go.jp/news/r8/sonota/20261204/01.pdf",
    "importance": "高",
    "whyImportant": "金融機関の組織・人材、融資審査、期中管理と、企業価値担保権を設定した場合の考え方を案本文で確認できる。",
    "topics": [
      "enterprise-value-security-business-lending"
    ]
  },
  {
    "id": "source-fsa-startup-lending-consultation-225026073",
    "title": "スタートアップ企業向け融資の考え方（案）に関する意見募集（225026073）",
    "type": "government",
    "typeLabel": "行政資料・意見募集",
    "authority": "金融庁",
    "publishedAt": "2026-12-04",
    "url": "https://public-comment.e-gov.go.jp/servlet/Public?CLASSNAME=PCMMSTDETAIL&Mode=0&id=225026073",
    "importance": "高",
    "whyImportant": "任意の意見募集であることと、2027年1月3日17時（日本時間）の受付締切を確認できる。",
    "topics": [
      "enterprise-value-security-business-lending"
    ]
  }
];
  for (const row of rows) {
    const list = window.SOURCE_DATA || [];
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.SOURCE_DATA = [...list, row];
  }
})();
