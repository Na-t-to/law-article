(() => {
  const rows = [
  {
    "id": "article-fsa-startup-lending-consultation-20261204",
    "title": "金融庁のスタートアップ融資案：成長までの資金と、融資後に見る指標",
    "publisher": "金融庁",
    "publishedAt": "2026-12-04",
    "collectedAt": "2026-12-06",
    "url": "https://www.fsa.go.jp/news/r8/sonota/20261204/20261204.html",
    "sourceLabel": "一次資料・意見募集",
    "sourceType": "primary",
    "status": "adopted",
    "summary": "金融庁は12月4日、スタートアップ企業向け融資に取り組む金融機関を対象に、審査・期中管理・検査監督の考え方の案を公表した。5月公表の事業性融資に関する基本的な考え方の別紙とし、本文も所要の修正を行う予定。任意の意見募集は2027年1月3日17時（日本時間）まで。",
    "whyImportant": [
      "案は、事業が成長する見込みと、その段階まで資金を確保して事業を続けられる見込みを分けて評価する。SaaSの例では、顧客あたり単価や解約率に影響する要因を成長の仮説に置き、資金が持つ期間と資金の減るペース、事業上の節目の達成状況から次の資金調達の見込みを検討する。",
      "金融機関には、審査時の仮説と主なKPIを融資後の管理に引き継ぎ、事業・資金調達の実績に応じて見通しを更新する考え方を示す。見通しが大きく変われば経営者や投資家と早めに対話し、個別案件だけでなく融資全体の集中度や貸倒実績も見る。",
      "企業価値担保権を設定し、平時の対話と適切な審査・管理を行う場合には、投資家から確約がない追加出資も、可能性を吟味したうえで返済原資の評価に織り込めると整理する。案は、実際の調達結果を確約の有無による差も含めて管理することを挙げる。",
      "すべての金融機関にスタートアップ融資を求めるものではない。12月4日の資料は意見募集段階で、企業価値担保権制度の創設や適用開始の資料とは別。確定版・適用日は今回の公表では示されていない。"
    ],
    "audience": [
      "金融機関法務・審査",
      "企業法務",
      "財務・資金調達担当"
    ],
    "audienceReason": "事業計画の見方を融資後に引き継ぐ際の着眼点と、追加出資を返済原資に含める際の考え方を確認できる。",
    "categories": [
      "事業再生・金融",
      "契約"
    ],
    "relatedTopics": [
      "enterprise-value-security-business-lending"
    ],
    "relatedIssues": [
      "enterprise-value-security-monitoring",
      "enterprise-value-security-use-cases"
    ],
    "primarySourceIds": [
      "source-fsa-startup-lending-draft-20261204",
      "source-fsa-startup-lending-consultation-225026073",
      "source-fsa-business-lending-basic-thinking-2026"
    ],
    "legacyReformInference": false,
    "whatChanged": "成長までの資金の見通しを期中管理へ引き継ぐ考え方、企業価値担保権がある場合の扱い、意見募集の期限を、既存の事業性融資テーマに資料として追加した。"
  }
];
  for (const row of rows) {
    const list = window.ARTICLE_DATA || [];
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.ARTICLE_DATA = [...list, row];
  }
})();
