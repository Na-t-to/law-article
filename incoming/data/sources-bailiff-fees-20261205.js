(() => {
  const rows = [
  {
    "id": "source-kanpo-bailiff-rule15-p2-20261204",
    "title": "官報号外第263号2頁：執行官の手数料及び費用に関する規則の一部改正（令和8年最高裁判所規則第15号）",
    "url": "https://www.kanpo.go.jp/20261204/20261204g00263/20261204g002630002f.html",
    "type": "government",
    "typeLabel": "一次資料・官報",
    "authority": "最高裁判所",
    "publishedAt": "2026-12-04",
    "importance": "高",
    "whyImportant": "改正规則の名称・番号・制定日と、第2条の休日・夜間の定義を確認できる。",
    "topics": []
  },
  {
    "id": "source-kanpo-bailiff-rule15-p3-20261204",
    "title": "官報号外第263号3頁：文書の送達、差押え・仮差押え等の手数料",
    "url": "https://www.kanpo.go.jp/20261204/20261204g00263/20261204g002630003f.html",
    "type": "government",
    "typeLabel": "一次資料・官報",
    "authority": "最高裁判所",
    "publishedAt": "2026-12-04",
    "importance": "高",
    "whyImportant": "第3条と第4条の新旧の金額、差押えの目的を達しなかった場合の改正を確認できる。",
    "topics": []
  },
  {
    "id": "source-kanpo-bailiff-rule15-p8-20261204",
    "title": "官報号外第263号8頁：執行官の手数料及び費用に関する規則改正の附則",
    "url": "https://www.kanpo.go.jp/20261204/20261204g00263/20261204g002630008f.html",
    "type": "government",
    "typeLabel": "一次資料・官報",
    "authority": "最高裁判所",
    "publishedAt": "2026-12-04",
    "importance": "高",
    "whyImportant": "附則第1項の施行期日と例外、附則第2項の経過措置、書記料・届書作成費用の改正を確認できる。",
    "topics": []
  },
  {
    "id": "source-kanpo-bailiff-rule15-act53-overview-20261204",
    "title": "民事関係手続等整備法（令和5年法律第53号）の概要・施行時期",
    "url": "https://www.moj.go.jp/content/001452759.pdf",
    "type": "government",
    "typeLabel": "一次資料・法務省資料",
    "authority": "法務省民事局",
    "publishedAt": "2025-12",
    "importance": "中",
    "whyImportant": "整備法の全面施行の時期と、2025年・2026年に施行された先行規定の区別を示す。",
    "topics": []
  }
];
  for (const row of rows) {
    const list = window.SOURCE_DATA || [];
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.SOURCE_DATA = [...list, row];
  }
})();
