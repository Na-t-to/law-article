(() => {
  const list = window.REFORM_EVENT_DATA;
  const additions = [
  {
    "id": "probation-volunteer-workplace-2026",
    "title": "改正保護司法・職務のための休暇と不利益取扱い（第19条・第20条）",
    "eventType": "law_amendment",
    "lawId": "probation-volunteers-act",
    "lawLabel": "保護司法",
    "relatedTopics": [],
    "effectiveDateStatus": "confirmed",
    "effectiveDate": "2026-12-01",
    "effectiveDateSourceIds": [
      "source-egov-probation-volunteer-act-effective-20261201"
    ],
    "matchSourceIds": [],
    "sourceIds": [
      "source-shugiin-probation-volunteer-law82-20251210",
      "source-egov-probation-volunteer-act-effective-20261201"
    ],
    "articleIds": [
      "article-probation-volunteer-workplace-20261130"
    ]
  }
];
  for (const item of additions) {
    const found = list.filter(row => row.id === item.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(item)) ||
        (item.url && list.some(row => row.id !== item.id && row.url === item.url))) throw new Error("Conflicting probation-volunteer record: " + item.id);
  }
  window.REFORM_EVENT_DATA = [...list, ...additions.filter(item => !list.some(row => row.id === item.id))];
})();
