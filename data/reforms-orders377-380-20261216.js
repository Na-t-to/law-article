(() => {
  const records = [
  {
    "id": "civil-code-will-form-2026-phase-2",
    "title": "民法等2026年改正・遺言方式のうち附則第1条第2号",
    "eventType": "law_amendment",
    "lawId": "civil-code",
    "lawLabel": "民法等",
    "relatedTopics": [],
    "effectiveDateStatus": "confirmed",
    "effectiveDate": "2027-06-01",
    "effectiveDateNote": "令和8年法律第45号附則第1条第2号の規定。成年後見の本体改正や第3号の保管証書遺言とは施行期日を分ける。",
    "effectiveDateSourceIds": [
      "source-kanpo-wills-order377-20261216",
      "source-shugiin-wills-civil-code-act45-20260624"
    ],
    "matchSourceIds": [
      "source-kanpo-wills-order377-20261216"
    ],
    "sourceIds": [
      "source-kanpo-wills-order377-20261216",
      "source-shugiin-wills-civil-code-act45-20260624"
    ],
    "formalSourceIds": [
      "source-kanpo-wills-order377-20261216",
      "source-shugiin-wills-civil-code-act45-20260624"
    ],
    "articleIds": []
  }
];
  const existing = window.REFORM_EVENT_DATA;
  if (records.some(r => existing.some(x => x.id === r.id))) throw new Error("Duplicate ID in LAW INDEX 2026-12-16");
  window.REFORM_EVENT_DATA = [...existing, ...records];
})();
