(() => {
  const updates = [
  {
    "id": "beneficial-ownership-reporting-law-2026",
    "title": "法人等の実質的支配者情報の把握・届出制度（2026年成立）",
    "lawLabel": "法人等の実質的支配者に係る情報の把握等に関する法律",
    "effectiveDateNote": "2026年12月11日成立。原則は公布から1年6か月以内の政令指定日。先行届出は公布から1年以内の別の政令指定日。既存法人等の初回届出は本則施行日から30日以内。公布日・法律番号と具体的な施行日は12月15日時点で未確認。"
  }
];
  const list = window.REFORM_EVENT_DATA;
  for (const update of updates) {
    if (list.filter(item => item.id === update.id).length !== 1) throw new Error("Missing or duplicate record: " + update.id);
  }
  window.REFORM_EVENT_DATA = list.map(item => ({...item, ...updates.find(update => update.id === item.id)}));
})();
