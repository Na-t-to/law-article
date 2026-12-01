(() => {
  const item = {
  "id": "article-important-varieties-plan-application-20261201",
  "title": "重要品種法の計画認定：育成は農林水産大臣、種苗生産は管轄の都道府県知事へ",
  "publisher": "農林水産省・官報",
  "publishedAt": "2026-11-30",
  "collectedAt": "2026-12-01",
  "url": "https://www.kanpo.go.jp/20261130/20261130g00259/pdf/20261130g00259full00010128.pdf#page=10",
  "sourceLabel": "一次資料・確定した施行規則",
  "sourceType": "primary",
  "status": "adopted",
  "summary": "農林水産省令第76号は2026年11月30日に公布され、12月1日に施行された。重要品種育成事業計画は農林水産大臣に、重要品種種苗生産事業活動計画は、同意を得た都道府県基本計画の実施区域を管轄する都道府県知事に申請する。確定した施行規則は、それぞれの申請書の記載事項と添付書類を定める。",
  "whyImportant": [
    "育成事業計画は法律第6条・施行規則第1条、種苗生産事業活動計画は法律第16条・施行規則第12条を確認する。対象となる事業に応じて申請先が異なり、いずれも単独または共同で申請できる。",
    "計画書に加え、申請者の区分に応じた定款・規約等、直近1年の事業・財務書類等を確認する。書類がない場合の代替の定めがあり、生産計画では記載事項に応じ施設や農地の資料等が加わる。全申請者に一律の添付一覧ではない。",
    "この認定制度は種苗法の品種登録や優先審査とは別。ここで確認したのは法令上の申請先・添付書類で、個別の受付窓口・電子申請案内は確認対象に含めていない。"
  ],
  "audience": [
    "品種育成・研究開発",
    "種苗生産事業者",
    "知財・法務"
  ],
  "audienceReason": "育成と種苗生産のどちらの計画を誰に提出するかを分け、次に確認する申請書類を絞れる。",
  "categories": [
    "知的財産"
  ],
  "relatedTopics": [
    "plant-variety-ip-important-varieties-2026"
  ],
  "relatedIssues": [
    "important-variety-certification-support-2026",
    "important-variety-implementation-rules-2026"
  ],
  "primarySourceIds": [
    "source-kanpo-important-varieties-regulation-76-20261130",
    "source-egov-important-varieties-act-2026",
    "source-kanpo-important-varieties-decrees-359-360-20261127"
  ],
  "reformEventId": "important-varieties-act-2026-enactment",
  "reformStageAtPublication": "finalized_pending",
  "reformStageSourceIds": [
    "source-kanpo-important-varieties-regulation-76-20261130"
  ],
  "whatChanged": "既存の重要品種法の改正イベントに、正式公布された施行規則と二種類の認定申請の整理を追加した。法の施行日は変更なし。"
};
  const list = window.ARTICLE_DATA;
  const same = list.filter(row => row.id === item.id);
  if (same.length > 1 || (same.length && JSON.stringify(same[0]) !== JSON.stringify(item)) ||
      list.some(row => row.id !== item.id && row.url === item.url)) throw new Error("Conflicting record: "+item.id);
  if (!same.length) window.ARTICLE_DATA = [...list, item];
  const before = {
  "id": "important-varieties-act-2026-enactment",
  "title": "重要品種の育成及びその種苗の生産の振興に関する法律・2026年制定",
  "eventType": "new_law",
  "lawId": "important-varieties-breeding-production-act",
  "lawLabel": "重要品種の育成及びその種苗の生産の振興に関する法律",
  "relatedTopics": [
    "plant-variety-ip-important-varieties-2026"
  ],
  "effectiveDateStatus": "confirmed",
  "effectiveDateNote": "令和8年政令第359号により2026年12月1日施行。2026年11月27日公布。",
  "effectiveDateSourceIds": [
    "source-kanpo-important-varieties-decrees-359-360-20261127"
  ],
  "matchSourceIds": [],
  "sourceIds": [
    "source-egov-important-varieties-act-2026",
    "source-shugiin-important-varieties-bill-2026",
    "source-egov-important-varieties-rule-draft-2026",
    "source-egov-important-varieties-basic-policy-draft-2026",
    "source-maff-important-variety-law-2026",
    "source-shugiin-important-varieties-act-2026-overview",
    "source-maff-important-variety-policy-draft-2026",
    "source-kanpo-important-varieties-decrees-359-360-20261127"
  ],
  "articleIds": [
    "article-maff-important-variety-policy-20260907"
  ],
  "effectiveDate": "2026-12-01",
  "formalSourceIds": [
    "source-kanpo-important-varieties-decrees-359-360-20261127"
  ]
};
  const after = {
  "id": "important-varieties-act-2026-enactment",
  "title": "重要品種の育成及びその種苗の生産の振興に関する法律・2026年制定",
  "eventType": "new_law",
  "lawId": "important-varieties-breeding-production-act",
  "lawLabel": "重要品種の育成及びその種苗の生産の振興に関する法律",
  "relatedTopics": [
    "plant-variety-ip-important-varieties-2026"
  ],
  "effectiveDateStatus": "confirmed",
  "effectiveDateNote": "令和8年政令第359号により2026年12月1日施行。2026年11月27日公布。",
  "effectiveDateSourceIds": [
    "source-kanpo-important-varieties-decrees-359-360-20261127"
  ],
  "matchSourceIds": [],
  "sourceIds": [
    "source-egov-important-varieties-act-2026",
    "source-shugiin-important-varieties-bill-2026",
    "source-egov-important-varieties-rule-draft-2026",
    "source-egov-important-varieties-basic-policy-draft-2026",
    "source-maff-important-variety-law-2026",
    "source-shugiin-important-varieties-act-2026-overview",
    "source-maff-important-variety-policy-draft-2026",
    "source-kanpo-important-varieties-decrees-359-360-20261127",
    "source-kanpo-important-varieties-regulation-76-20261130"
  ],
  "articleIds": [
    "article-maff-important-variety-policy-20260907",
    "article-important-varieties-plan-application-20261201"
  ],
  "effectiveDate": "2026-12-01",
  "formalSourceIds": [
    "source-kanpo-important-varieties-decrees-359-360-20261127",
    "source-kanpo-important-varieties-regulation-76-20261130"
  ]
};
  const stable = v => JSON.stringify(v, (_k, x) => x && typeof x === "object" && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map(k=>[k,x[k]])) : x);
  const events = window.REFORM_EVENT_DATA;
  const found = events.filter(x=>x.id===before.id);
  if (found.length !== 1 || ![stable(before),stable(after)].includes(stable(found[0]))) throw new Error("Unexpected important-varieties event baseline");
  window.REFORM_EVENT_DATA = events.map(x=>x.id===before.id?after:x);

})();
