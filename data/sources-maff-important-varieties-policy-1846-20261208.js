(() => {
  const stable = v => JSON.stringify(v, (_k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k,x[k]])) : x);
  const append = (list, row) => {
    const same = list.filter(x => x.id === row.id);
    if (same.length > 1 || (same.length && stable(same[0]) !== stable(row)) || list.some(x => x.id !== row.id && x.url === row.url)) throw new Error("Conflicting record: " + row.id);
    return same.length ? list : [...list,row];
  };
  const sources = [
  {
    "id": "source-maff-important-varieties-basic-policy-1846-20261208",
    "title": "重要品種の育成及びその種苗の生産の振興に関する基本的な方針（令和8年農林水産省告示第1846号）",
    "type": "government",
    "typeLabel": "一次資料・法第5条に基づく基本方針（確定）",
    "authority": "農林水産省",
    "publishedAt": "2026-12-08",
    "url": "https://www.affrc.maff.go.jp/hinsyu_horitu/attach/pdf/index-26.pdf",
    "importance": "高",
    "whyImportant": "重要品種の定義の解釈、育成事業・種苗生産事業活動の記載事項と目標、都道府県基本計画の内容を確認できる。",
    "topics": [
      "plant-variety-ip-important-varieties-2026"
    ]
  },
  {
    "id": "source-maff-important-varieties-breeding-application-portal",
    "title": "重要品種育成事業計画の申請・認定に関する情報",
    "type": "government",
    "typeLabel": "一次資料・育成事業の手続案内",
    "authority": "農林水産技術会議",
    "url": "https://www.affrc.maff.go.jp/hinsyu_horitu/ikusei.html",
    "importance": "高",
    "whyImportant": "育成事業計画の事前相談窓口、様式、作成手引きを確認できる。",
    "topics": [
      "plant-variety-ip-important-varieties-2026"
    ]
  }
];
  window.SOURCE_DATA = sources.reduce(append, window.SOURCE_DATA);
})();
