(() => {
  const rows = [
  {
    "id": "supplement-food-labeling-2026-proposal",
    "title": "サプリメント食品の容器包装表示の府令案",
    "eventType": "regulation_or_guideline",
    "lawId": "food-labeling-standards",
    "lawLabel": "食品表示基準等",
    "relatedTopics": [],
    "effectiveDateStatus": "phased",
    "effectiveDateNote": "案：原則は公布日（暦日未確定）。別表第26・第27の改正は2030年4月1日予定。2030年3月31日までに製造・加工・輸入される対象加工食品の表示には経過措置を設ける案。",
    "effectiveDateSourceIds": [
      "source-caa-supplement-labeling-draft-20261207"
    ],
    "sourceIds": [
      "source-caa-supplement-labeling-consultation-235080089",
      "source-caa-supplement-labeling-draft-20261207"
    ],
    "matchSourceIds": [
      "source-caa-supplement-labeling-consultation-235080089",
      "source-caa-supplement-labeling-draft-20261207"
    ],
    "articleIds": [
      "article-caa-supplement-labeling-20261207"
    ]
  },
  {
    "id": "supplement-food-gmp-2026-proposal",
    "title": "サプリメント食品の定義と製造・加工基準（GMP）の告示案",
    "eventType": "regulation_or_guideline",
    "lawId": "food-sanitation-supplement-standards",
    "lawLabel": "食品衛生法に基づく規格基準・GMP",
    "relatedTopics": [],
    "effectiveDateStatus": "phased",
    "effectiveDateNote": "案：規格基準の定義等は告示日（2027年4月を予定、暦日未確定）。GMP適合義務と新GMP告示は2030年4月1日予定。附則に対象形状・施行前製造等の経過措置案がある。",
    "effectiveDateSourceIds": [
      "source-caa-supplement-gmp-overview-20261207",
      "source-caa-supplement-definition-draft-20261207",
      "source-caa-supplement-gmp-draft-20261207"
    ],
    "sourceIds": [
      "source-caa-supplement-gmp-consultation-235110036",
      "source-caa-supplement-gmp-overview-20261207",
      "source-caa-supplement-definition-draft-20261207",
      "source-caa-supplement-gmp-draft-20261207"
    ],
    "matchSourceIds": [
      "source-caa-supplement-gmp-consultation-235110036",
      "source-caa-supplement-gmp-draft-20261207"
    ],
    "articleIds": [
      "article-caa-supplement-gmp-20261207"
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
