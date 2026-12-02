(() => {
  const items = [
  {
    "id": "source-cfa-dbs-alternative-outline-20261201",
    "title": "こども性暴力防止法に関するシステムを当面運用しないことに伴う代替方策（骨子）",
    "url": "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/4f4713c0-6de4-417c-a2aa-59a33ff8bdf6/fe242784/20261201_policies_child-safety_efforts_koseibouhou_system_05.pdf",
    "type": "government_material",
    "typeLabel": "一次資料・閣議後会見公表資料（骨子）",
    "whyImportant": "紙等を前提とする代替運用、新規従事者・施行時現職者・認定対象事業の扱いと、新システム開発の目標を分けて示す。",
    "authority": "こども家庭庁",
    "publishedAt": "2026-12-01",
    "importance": "高",
    "topics": [
      "child-sexual-violence-prevention-dbs"
    ]
  },
  {
    "id": "source-cfa-dbs-alternative-notice-20261201",
    "title": "こども性暴力防止法に関するシステムを当面運用しないことに伴う代替方策（骨子）について（周知）",
    "url": "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/4f4713c0-6de4-417c-a2aa-59a33ff8bdf6/298da5d2/20261201_policies_child-safety_efforts_koseibouhou_system_04.pdf",
    "type": "government_material",
    "typeLabel": "一次資料・事務連絡",
    "whyImportant": "2026年12月25日の法施行に変更がないことと、骨子を取りまとめたことを関係部署等に周知。",
    "authority": "こども家庭庁",
    "publishedAt": "2026-12-01",
    "importance": "高",
    "topics": [
      "child-sexual-violence-prevention-dbs"
    ]
  }
];
  for (const item of items) {
    const list = window.SOURCE_DATA;
    const same = list.filter(row => row.id === item.id);
    if (same.length > 1 || (same.length && JSON.stringify(same[0]) !== JSON.stringify(item)) ||
      list.some(row => row.id !== item.id && row.url === item.url)) throw new Error("Conflicting record: "+item.id);
    if (!same.length) window.SOURCE_DATA = [...list, item];
  }
})();
