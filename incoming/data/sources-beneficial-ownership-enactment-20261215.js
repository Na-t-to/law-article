(() => {
  const updates = [
  {
    "id": "source-shugiin-222-bill-19-progress-20261124",
    "whyImportant": "11月24日に衆議院、12月11日に参議院が本会議で可決。12月15日確認時点で、審議経過の公布日・法律番号欄は未記載。"
  },
  {
    "id": "source-shugiin-222-bill-20-progress-20261124",
    "whyImportant": "関係法律の整備法案も11月24日に衆議院、12月11日に参議院が本会議で可決。12月15日確認時点で、審議経過の公布日・法律番号欄は未記載。"
  }
];
  const list = window.SOURCE_DATA;
  for (const update of updates) {
    if (list.filter(item => item.id === update.id).length !== 1) throw new Error("Missing or duplicate record: " + update.id);
  }
  window.SOURCE_DATA = list.map(item => ({...item, ...updates.find(update => update.id === item.id)}));
})();
