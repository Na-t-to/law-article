(() => {
  const stable = v => JSON.stringify(v, (_k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k,x[k]])) : x);
  const append = (list, row) => {
    const same = list.filter(x => x.id === row.id);
    if (same.length > 1 || (same.length && stable(same[0]) !== stable(row)) || list.some(x => x.id !== row.id && x.url === row.url)) throw new Error("Conflicting record: " + row.id);
    return same.length ? list : [...list,row];
  };
  const item = {
  "id": "article-maff-important-varieties-basic-policy-1846-20261208",
  "title": "重要品種法の基本方針を公表：広域普及の考え方と二つの事業計画",
  "publisher": "農林水産省",
  "publishedAt": "2026-12-08",
  "collectedAt": "2026-12-08",
  "url": "https://www.affrc.maff.go.jp/hinsyu_horitu/attach/pdf/index-26.pdf",
  "sourceLabel": "一次資料・農林水産省告示第1846号",
  "sourceType": "primary",
  "status": "adopted",
  "summary": "農林水産省は2026年12月8日、重要品種法第5条に基づく基本方針を公表した。重要品種の形質・広域普及・品種登録の考え方を示し、育成事業計画と種苗生産事業活動計画に記載する事項を具体化した。法律本体は12月1日に施行済み。",
  "whyImportant": [
    "方針の第一の2は、省力化・多収化・高温耐性等に資する形質、広域普及の可能性、品種登録の三点を整理。広域普及では、権利の許諾や販売契約等によって、複数の都道府県への種苗の供給または複数の都道府県での収穫物の生産等が制限されないかを確認する。",
    "育成事業計画には、種苗を普及させる地域・面積の目標や広域普及に向けた措置を記載する。種苗生産事業活動計画には、面積当たりの種苗生産量や作業時間など、取組に応じた効率化の目標を置き、都道府県基本計画の対象品種・実施区域と照合する。",
    "国の促進目標は、2030年度までに認定事業者が35品種を育成し、認定実施者が35の重要品種について種苗を生産すること。個別の事業者に35品種を求める認定条件ではない。",
    "農林水産省は育成事業計画の事前相談窓口と様式を別に案内している。種苗生産事業活動計画の認定や、種苗法の品種登録とは手続を分けて確認する。"
  ],
  "audience": [
    "品種育成・研究開発",
    "種苗生産事業者",
    "知財・法務"
  ],
  "audienceReason": "取引や許諾が広域普及を妨げないか、育成計画と種苗生産計画に何を盛り込むかを確認できる。",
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
    "source-maff-important-varieties-basic-policy-1846-20261208",
    "source-maff-important-varieties-breeding-application-portal",
    "source-egov-important-varieties-act-2026",
    "source-kanpo-important-varieties-decrees-359-360-20261127"
  ],
  "reformEventId": "important-varieties-act-2026-enactment",
  "reformStageAtPublication": "effective",
  "reformStageSourceIds": [
    "source-kanpo-important-varieties-decrees-359-360-20261127"
  ],
  "whatChanged": "従前の基本方針案を残し、12月8日公表の確定方針と育成事業の手続案内を追加した。法の施行日は変更なし。"
};
  window.ARTICLE_DATA = append(window.ARTICLE_DATA, item);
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
    "source-kanpo-important-varieties-regulation-76-20261130",
    "source-maff-important-varieties-basic-policy-1846-20261208"
  ],
  "articleIds": [
    "article-maff-important-variety-policy-20260907",
    "article-important-varieties-plan-application-20261201",
    "article-maff-important-varieties-basic-policy-1846-20261208"
  ],
  "effectiveDate": "2026-12-01",
  "formalSourceIds": [
    "source-kanpo-important-varieties-decrees-359-360-20261127",
    "source-kanpo-important-varieties-regulation-76-20261130",
    "source-maff-important-varieties-basic-policy-1846-20261208"
  ]
};
  const list = window.REFORM_EVENT_DATA;
  const same = list.filter(x => x.id === before.id);
  if (same.length !== 1 || ![stable(before),stable(after)].includes(stable(same[0]))) throw new Error("Unexpected important-varieties event baseline");
  window.REFORM_EVENT_DATA = list.map(x => x.id === before.id ? after : x);
})();
