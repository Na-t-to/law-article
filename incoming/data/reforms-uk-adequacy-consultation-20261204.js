(() => {
  const rows = [
  {
    "id": "uk-adequacy-supplementary-rules-2026",
    "title": "日英相互認証の対象拡大に向けた英国発個人データの補完的ルール案",
    "eventType": "regulation_or_guideline",
    "lawId": "uk-data-adequacy-supplementary-rules",
    "lawLabel": "英国十分性認定に基づく移転の補完的ルール",
    "relatedTopics": [],
    "effectiveDateStatus": "unknown",
    "effectiveDateNote": "資料1-1は補完的ルールの公布・施行を2026年度中と予定。具体的な施行日及び対象拡大の発効日は未確定。",
    "effectiveDateSourceIds": [
      "source-ppc-uk-adequacy-supplement-explanation-20261202"
    ],
    "sourceIds": [
      "source-ppc-uk-adequacy-consultation-240000135",
      "source-ppc-uk-adequacy-supplement-explanation-20261202",
      "source-ppc-uk-adequacy-supplement-draft-20261202"
    ],
    "matchSourceIds": [
      "source-ppc-uk-adequacy-consultation-240000135",
      "source-ppc-uk-adequacy-supplement-draft-20261202"
    ],
    "articleIds": [
      "article-ppc-uk-adequacy-consultation-20261203"
    ]
  }
];
  for (const row of rows) {
    const list = window.REFORM_EVENT_DATA || [];
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.REFORM_EVENT_DATA = [...list, row];
  }
})();
