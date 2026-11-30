(() => {
  const list = window.ARTICLE_DATA;
  const additions = [
  {
    "id": "article-probation-volunteer-workplace-20261130",
    "title": "改正保護司法は12月1日施行：休暇を取りやすくする努力義務と不利益取扱いの禁止",
    "publisher": "衆議院・e-Gov法令検索",
    "publishedAt": "2026-11-30",
    "collectedAt": "2026-11-30",
    "url": "https://www.shugiin.go.jp/Internet/itdb_housei.nsf/html/housei/21920251210082.htm",
    "sourceLabel": "一次資料・制定法律と施行履歴",
    "sourceType": "primary",
    "status": "adopted",
    "summary": "2026年12月1日、改正保護司法の第19条・第20条が施行される。国・地方公共団体を除く事業主には、従業員が保護司の職務を行うための休暇を取得しやすい環境の整備などが努力義務となる。保護司の職務のために休暇を取ったことなどを理由とする解雇その他の不利益取扱いは、別の条文で禁止される。",
    "whyImportant": [
      "第19条は環境整備等の努力義務。保護司専用の有給休暇を一律に設ける規定ではない。人事・労務では、既存の休暇制度でどう申請できるか、どこに相談するかを確認できる。",
      "第20条は、保護司の職務のための休暇取得に加え、保護司であること、保護司になろうとしたこと、以前に保護司であったことを理由とする解雇その他の不利益取扱いを禁じる。休暇制度の検討と、不利益取扱いを防ぐ人事運用は分けて点検したい。",
      "この整理の施行日は第19条・第20条についてのもの。改正法には、更生保護法の一部など、2027年6月1日に施行される別の規定もある。"
    ],
    "audience": [
      "人事・労務",
      "企業法務"
    ],
    "audienceReason": "従業員が保護司の職務を担うときの休暇の取り扱いと、人事判断で避けるべき取扱いを区別できる。",
    "categories": [
      "労務"
    ],
    "relatedTopics": [],
    "relatedIssues": [],
    "primarySourceIds": [
      "source-shugiin-probation-volunteer-law82-20251210",
      "source-egov-probation-volunteer-act-effective-20261201"
    ],
    "reformEventId": "probation-volunteer-workplace-2026",
    "reformStageAtPublication": "finalized_pending",
    "reformStageSourceIds": [
      "source-shugiin-probation-volunteer-law82-20251210",
      "source-egov-probation-volunteer-act-effective-20261201"
    ],
    "whatChanged": "保護司法に事業主の措置と不利益取扱いの禁止が新設される。民間企業向けに第19条・第20条の2026年12月1日施行を収録。"
  }
];
  for (const item of additions) {
    const found = list.filter(row => row.id === item.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(item)) ||
        (item.url && list.some(row => row.id !== item.id && row.url === item.url))) throw new Error("Conflicting probation-volunteer record: " + item.id);
  }
  window.ARTICLE_DATA = [...list, ...additions.filter(item => !list.some(row => row.id === item.id))];
})();
