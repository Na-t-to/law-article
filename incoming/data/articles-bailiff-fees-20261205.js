(() => {
  const rows = [
  {
    "id": "article-kanpo-bailiff-fees-rule15-20261204",
    "title": "執行官の手数料・夜間の定義を改正：原則2027年4月1日施行",
    "publisher": "最高裁判所",
    "publishedAt": "2026-12-04",
    "collectedAt": "2026-12-05",
    "url": "https://www.kanpo.go.jp/20261204/20261204g00263/20261204g002630002f.html",
    "sourceLabel": "一次資料・最高裁判所規則",
    "sourceType": "primary",
    "status": "adopted",
    "summary": "2026年12月4日、令和8年最高裁判所規則第15号が公布された。文書の送達や差押え・仮差押えに係る手数料を見直し、休日・夜間の定義を変更する。原則は2027年4月1日施行。第34条・第35条・第41条は、令和5年法律第53号の全面施行に合わせて施行する。",
    "whyImportant": [
      "第3条の文書送達は1件1,800円から2,000円。申出に基づいて休日・夜間に実施する場合の加算は2,400円から3,000円。第2条の夜間は、19時〜翌7時から17時〜翌8時30分になり、休日は裁判所の休日に関する法律第1条第1項による裁判所の休日となる。",
      "第4条の差押え・仮差押えは、別段の定めがない場合、執行すべき債権額20万円以下で4,000円から4,500円、50万円超100万円以下で8,000円から9,000円、1,000万円超で15,500円から17,500円。着手して目的を達しなかった場合は、20万円以下のときは3,000円、その他のときは第1項の額の半額となる。",
      "附則第2項は、施行前に完了していない執行官の事務に係る手数料の額を従前の例によると定める。進行中の案件の費用を確認するときは、改定表だけでなく各事務の進行状況と経過措置を確かめる。",
      "第34条（記録等の閲覧）、第35条（書記料）、第41条（届書作成費用）は4月1日施行から除かれる。法務省資料は整備法の全面施行を公布後5年以内と説明しており、この官報はその暦日を指定していない。"
    ],
    "audience": [
      "企業法務",
      "債権管理・回収担当",
      "民事執行実務"
    ],
    "audienceReason": "執行官による送達や執行の費用を見積もる際、改定額が適用される範囲と施行期日を確認できる。",
    "categories": [
      "商事・取引"
    ],
    "relatedTopics": [],
    "relatedIssues": [],
    "primarySourceIds": [
      "source-kanpo-bailiff-rule15-p2-20261204",
      "source-kanpo-bailiff-rule15-p3-20261204",
      "source-kanpo-bailiff-rule15-p8-20261204",
      "source-kanpo-bailiff-rule15-act53-overview-20261204"
    ],
    "reformEventId": "bailiff-fee-rules-2026-supreme-court-rule15",
    "reformStageAtPublication": "finalized_pending",
    "reformStageSourceIds": [
      "source-kanpo-bailiff-rule15-p2-20261204",
      "source-kanpo-bailiff-rule15-p8-20261204"
    ],
    "whatChanged": "手数料の改定、休日・夜間の定義、経過措置を一つの改正イベントに収録。裁判所への申立手数料や民事裁判情報データベースの改正とは区別した。"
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
