(() => {

  const rows = [
  {
    "id": "article-kanpo-whistleblower-dbs-order368-20261202",
    "title": "公益通報の対象法律にこども性暴力防止法を追加：12月25日施行",
    "publisher": "官報",
    "publishedAt": "2026-12-02",
    "collectedAt": "2026-12-03",
    "url": "https://www.kanpo.go.jp/20261202/20261202g00261/20261202g002610013f.html",
    "sourceLabel": "一次資料・官報",
    "sourceType": "primary",
    "status": "adopted",
    "summary": "12月2日に公布された政令第368号により、こども性暴力防止法（令和6年法律第69号）が公益通報者保護法の対象法律に加わる。施行は同法と同じ2026年12月25日。消費者庁は同日、意見募集（235040017）の結果を公示し、意見を踏まえた案の修正はなかったとした。",
    "whyImportant": [
      "法定の通報対象事実は公益通報者保護法第2条第3項に従って判断する。対象法律の追加だけで、その法律への違反がすべて対象となるわけではない。",
      "12月1日施行の公益通報者保護法本体の改正とは別。民事裁判情報活用促進法を対象に加える別の案（235040018）は、政令第368号には含まれない。"
    ],
    "audience": [
      "企業法務",
      "内部通報担当",
      "学校・教育保育事業者"
    ],
    "categories": [
      "危機管理・コンプライアンス",
      "労務"
    ],
    "relatedTopics": [
      "whistleblower-internal-reporting",
      "child-sexual-violence-prevention-dbs"
    ],
    "relatedIssues": [
      "wb-system-controls",
      "dbs-prevention-employment"
    ],
    "primarySourceIds": [
      "source-kanpo-whistleblower-dbs-order368-20261202",
      "source-caa-whistleblower-dbs-order368-result-20261202"
    ],
    "reformEventId": "whistleblower-covered-laws-dbs-2026-proposal",
    "reformStageAtPublication": "finalized_pending",
    "reformStageSourceIds": [
      "source-kanpo-whistleblower-dbs-order368-20261202",
      "source-caa-whistleblower-dbs-order368-result-20261202"
    ],
    "whatChanged": "10月に公示された対象法律の追加案を、公布政令に基づき12月25日施行で確定。"
  },
  {
    "id": "article-kanpo-commercial-code-ebl-act90-20261202",
    "title": "電子船荷証券記録・電子倉荷証券記録を設ける改正商法が公布：本体の施行日は政令待ち",
    "publisher": "官報",
    "publishedAt": "2026-12-02",
    "collectedAt": "2026-12-03",
    "url": "https://www.kanpo.go.jp/20261202/20261202g00261/20261202g002610003f.html",
    "sourceLabel": "一次資料・官報",
    "sourceType": "primary",
    "status": "adopted",
    "summary": "商法及び国際海上物品運送法の改正法（令和8年法律第90号）が12月2日に公布された。商法は電子船荷証券記録・電子倉荷証券記録に関する規定を設ける。附則第1条は、本体の施行を公布後1年以内の政令で定める日とした。公布日施行は、経過措置を政令に委任する附則第4条に限られる。",
    "whyImportant": [
      "2024年の法制審議会要綱を追ってきた段階から、公布済みの法律を確認できる段階に移った。電子記録制度が12月2日に利用可能になったという意味ではない。",
      "附則第2条は、施行日前に締結された運送契約・寄託契約等について従前の例によるとする。移行時はシステムの切替日だけでなく、取引が経過措置のどちらに当たるかを分けて確認する。"
    ],
    "audience": [
      "企業法務",
      "貿易・物流担当",
      "金融機関"
    ],
    "categories": [
      "商事・取引"
    ],
    "relatedTopics": [
      "electronic-bill-of-lading-trade-dx"
    ],
    "relatedIssues": [
      "ebl-legislative-status",
      "ebl-control-transfer-record"
    ],
    "primarySourceIds": [
      "source-kanpo-commercial-code-ebl-act90-20261202",
      "source-kanpo-commercial-code-ebl-act90-supplement-20261202"
    ],
    "reformEventId": "commercial-code-ebl-act90-2026",
    "reformStageAtPublication": "partially_effective",
    "reformStageSourceIds": [
      "source-kanpo-commercial-code-ebl-act90-20261202",
      "source-kanpo-commercial-code-ebl-act90-supplement-20261202"
    ],
    "whatChanged": "公布版を登録し、従来の要綱や法制化前の実務とは区別。本体の施行日を推定しない。"
  }
];
  for (const row of rows) {
    const list = window.ARTICLE_DATA;
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.ARTICLE_DATA = [...list, row];
  }
})();
(() => {
  const before = {
  "id": "whistleblower-covered-laws-dbs-2026-proposal",
  "title": "公益通報対象法律政令・こども性暴力防止法追加案",
  "eventType": "regulation_or_guideline",
  "lawId": "whistleblower-covered-laws-order",
  "lawLabel": "公益通報者保護法別表第八号の法律を定める政令",
  "relatedTopics": [
    "whistleblower-internal-reporting",
    "child-sexual-violence-prevention-dbs"
  ],
  "effectiveDateStatus": "planned",
  "effectiveDate": "2026-12-25",
  "effectiveDateNote": "案の施行期日はこども性暴力防止法の施行の日（2026年12月25日）。政令改正の最終確定前。",
  "effectiveDateSourceIds": [
    "source-caa-whistleblower-dbs-coverage-outline-20261001"
  ],
  "sourceIds": [
    "source-caa-whistleblower-dbs-coverage-proposal-20261001",
    "source-caa-whistleblower-dbs-coverage-outline-20261001"
  ],
  "matchSourceIds": [
    "source-caa-whistleblower-dbs-coverage-proposal-20261001",
    "source-caa-whistleblower-dbs-coverage-outline-20261001"
  ],
  "articleIds": []
};
  const after = {
  "id": "whistleblower-covered-laws-dbs-2026-proposal",
  "title": "公益通報対象法律政令・こども性暴力防止法の追加（令和8年政令第368号）",
  "eventType": "regulation_or_guideline",
  "lawId": "whistleblower-covered-laws-order",
  "lawLabel": "公益通報者保護法別表第八号の法律を定める政令",
  "relatedTopics": [
    "whistleblower-internal-reporting",
    "child-sexual-violence-prevention-dbs"
  ],
  "effectiveDateStatus": "confirmed",
  "effectiveDate": "2026-12-25",
  "effectiveDateNote": "公布政令の附則により、こども性暴力防止法の施行の日（2026年12月25日）から施行。",
  "effectiveDateSourceIds": [
    "source-kanpo-whistleblower-dbs-order368-20261202"
  ],
  "sourceIds": [
    "source-caa-whistleblower-dbs-coverage-proposal-20261001",
    "source-caa-whistleblower-dbs-coverage-outline-20261001",
    "source-kanpo-whistleblower-dbs-order368-20261202",
    "source-caa-whistleblower-dbs-order368-result-20261202"
  ],
  "matchSourceIds": [
    "source-caa-whistleblower-dbs-coverage-proposal-20261001",
    "source-caa-whistleblower-dbs-coverage-outline-20261001"
  ],
  "articleIds": [
    "article-kanpo-whistleblower-dbs-order368-20261202"
  ],
  "formalSourceIds": [
    "source-kanpo-whistleblower-dbs-order368-20261202",
    "source-caa-whistleblower-dbs-order368-result-20261202"
  ]
};
  const matching = window.REFORM_EVENT_DATA.filter(x=>x.id===before.id);
  if (matching.length!==1) throw new Error("Missing or duplicate base event " + before.id);
  if (JSON.stringify(matching[0])!==JSON.stringify(after)) {
    if(JSON.stringify(matching[0])!==JSON.stringify(before)) throw new Error("Stale base event " + before.id);
    window.REFORM_EVENT_DATA=window.REFORM_EVENT_DATA.map(x=>x.id===before.id ? after : x);
  }

  const rows = [
  {
    "id": "commercial-code-ebl-act90-2026",
    "title": "商法及び国際海上物品運送法・電子船荷証券等の2026年改正",
    "eventType": "law_amendment",
    "lawId": "commercial-code-electronic-bill-of-lading",
    "lawLabel": "商法及び国際海上物品運送法",
    "relatedTopics": [
      "electronic-bill-of-lading-trade-dx"
    ],
    "effectiveDateStatus": "phased",
    "effectiveDateNote": "附則第4条（経過措置の政令委任）は2026年12月2日施行。電子記録制度等の本体は公布の日から起算して1年を超えない範囲内において政令で定める日から施行。",
    "effectiveDateSourceIds": [
      "source-kanpo-commercial-code-ebl-act90-supplement-20261202"
    ],
    "sourceIds": [
      "source-kanpo-commercial-code-ebl-act90-20261202",
      "source-kanpo-commercial-code-ebl-act90-supplement-20261202"
    ],
    "formalSourceIds": [
      "source-kanpo-commercial-code-ebl-act90-20261202",
      "source-kanpo-commercial-code-ebl-act90-supplement-20261202"
    ],
    "matchSourceIds": [
      "source-kanpo-commercial-code-ebl-act90-20261202"
    ],
    "articleIds": [
      "article-kanpo-commercial-code-ebl-act90-20261202"
    ]
  }
];
  for (const row of rows) {
    const list = window.REFORM_EVENT_DATA;
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.REFORM_EVENT_DATA = [...list, row];
  }
})();
