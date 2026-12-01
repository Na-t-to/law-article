(() => {
  const item = {
  "id": "source-kanpo-important-varieties-regulation-76-20261130",
  "title": "重要品種の育成及びその種苗の生産の振興に関する法律施行規則（令和8年農林水産省令第76号）",
  "type": "ordinance",
  "typeLabel": "一次資料・官報号外第259号10頁から",
  "authority": "農林水産省",
  "publishedAt": "2026-11-30",
  "url": "https://www.kanpo.go.jp/20261130/20261130g00259/pdf/20261130g00259full00010128.pdf#page=10",
  "importance": "高",
  "whyImportant": "第1条と第12条で二つの計画の認定申請書・添付書類を定める。附則第1条により2026年12月1日施行。",
  "topics": [
    "plant-variety-ip-important-varieties-2026"
  ]
};
  const list = window.SOURCE_DATA;
  const same = list.filter(row => row.id === item.id);
  if (same.length > 1 || (same.length && JSON.stringify(same[0]) !== JSON.stringify(item)) ||
      list.some(row => row.id !== item.id && row.url === item.url)) throw new Error("Conflicting record: "+item.id);
  if (!same.length) window.SOURCE_DATA = [...list, item];
})();
