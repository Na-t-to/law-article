(() => {
  const rows = [
  {
    "id": "security-assignment-registration-rules-2026-proposal",
    "title": "譲渡担保法施行に伴う登記令等の改正案",
    "eventType": "regulation_or_guideline",
    "lawId": "security-assignment-retention-title-act",
    "lawLabel": "譲渡担保法（譲渡担保契約及び所有権留保契約に関する法律）",
    "relatedTopics": [
      "security-assignment-retention-title"
    ],
    "effectiveDateStatus": "planned",
    "effectiveDate": "2027-12",
    "effectiveDateNote": "政令案の概要に示された2027年12月予定。具体日未確定。2025年公布の譲渡担保法本体の施行期日とは別に確認する。",
    "effectiveDateSourceIds": [
      "source-moj-security-registration-overview-20261212"
    ],
    "sourceIds": [
      "source-moj-security-registration-consultation-300080361",
      "source-moj-security-registration-draft-20261212",
      "source-moj-security-registration-overview-20261212"
    ],
    "matchSourceIds": [
      "source-moj-security-registration-consultation-300080361",
      "source-moj-security-registration-draft-20261212"
    ],
    "articleIds": [
      "article-moj-security-registration-draft-20261212"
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
