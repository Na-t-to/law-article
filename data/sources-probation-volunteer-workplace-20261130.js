(() => {
  const list = window.SOURCE_DATA;
  const additions = [
  {
    "id": "source-shugiin-probation-volunteer-law82-20251210",
    "title": "更生保護制度の充実を図るための保護司法等の一部を改正する法律（令和7年法律第82号）",
    "authority": "衆議院",
    "url": "https://www.shugiin.go.jp/Internet/itdb_housei.nsf/html/housei/21920251210082.htm",
    "type": "law",
    "typeLabel": "一次資料・制定法律",
    "importance": "高",
    "whyImportant": "改正保護司法第19条の努力義務と第20条の不利益取扱い禁止の条文を確認できる。施行期日と経過措置は改正法附則に定める。",
    "topics": [],
    "publishedAt": "2025-12-10"
  },
  {
    "id": "source-egov-probation-volunteer-act-effective-20261201",
    "title": "保護司法（令和8年12月1日施行の改正反映版）",
    "authority": "デジタル庁・e-Gov法令検索",
    "url": "https://laws.e-gov.go.jp/law/325AC0000000204?occasion_date=20261225",
    "type": "law",
    "typeLabel": "一次資料・改正反映後の条文と施行履歴",
    "importance": "高",
    "whyImportant": "令和7年法律第82号による保護司法の改正が2026年12月1日施行であることと、改正後の第19条・第20条を確認できる。",
    "topics": []
  }
];
  for (const item of additions) {
    const found = list.filter(row => row.id === item.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(item)) ||
        (item.url && list.some(row => row.id !== item.id && row.url === item.url))) throw new Error("Conflicting probation-volunteer record: " + item.id);
  }
  window.SOURCE_DATA = [...list, ...additions.filter(item => !list.some(row => row.id === item.id))];
})();
