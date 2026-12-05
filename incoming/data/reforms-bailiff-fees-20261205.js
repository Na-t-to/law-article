(() => {
  const rows = [
  {
    "id": "bailiff-fee-rules-2026-supreme-court-rule15",
    "title": "執行官の手数料及び費用に関する規則・令和8年最高裁判所規則第15号",
    "eventType": "regulation_or_guideline",
    "lawId": "bailiff-fees-and-costs-rules",
    "lawLabel": "執行官の手数料及び費用に関する規則",
    "relatedTopics": [],
    "effectiveDateStatus": "phased",
    "effectiveDates": [
      "2027-04-01"
    ],
    "effectiveDateNote": "原則は2027年4月1日施行。第34条・第35条・第41条の改正は、令和5年法律第53号の施行の日に施行（この官報では具体日を指定していない）。施行前に完了していない執行官の事務に係る手数料の額は従前の例による。",
    "effectiveDateSourceIds": [
      "source-kanpo-bailiff-rule15-p8-20261204"
    ],
    "sourceIds": [
      "source-kanpo-bailiff-rule15-p2-20261204",
      "source-kanpo-bailiff-rule15-p3-20261204",
      "source-kanpo-bailiff-rule15-p8-20261204",
      "source-kanpo-bailiff-rule15-act53-overview-20261204"
    ],
    "formalSourceIds": [
      "source-kanpo-bailiff-rule15-p2-20261204",
      "source-kanpo-bailiff-rule15-p3-20261204",
      "source-kanpo-bailiff-rule15-p8-20261204"
    ],
    "matchSourceIds": [
      "source-kanpo-bailiff-rule15-p2-20261204",
      "source-kanpo-bailiff-rule15-p8-20261204"
    ],
    "articleIds": [
      "article-kanpo-bailiff-fees-rule15-20261204"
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
