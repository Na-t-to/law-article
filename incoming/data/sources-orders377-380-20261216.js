(() => {
  const records = [
  {
    "id": "source-kanpo-whistleblower-order378-20261216",
    "title": "公益通報対象法律政令の一部改正（令和8年政令第378号）",
    "type": "government",
    "typeLabel": "一次資料・官報",
    "authority": "内閣",
    "publishedAt": "2026-12-16",
    "url": "https://www.kanpo.go.jp/20261216/20261216g00271/20261216g002710004f.html",
    "importance": "高",
    "whyImportant": "別表に掲げる政令の第478号に民事裁判情報活用促進法を追加し、その附則第1条ただし書の規定の施行日に連動させる。",
    "topics": [
      "whistleblower-internal-reporting",
      "civil-court-information-database"
    ]
  },
  {
    "id": "source-kanpo-workers-comp-orders379-380-20261216",
    "title": "労災保険法等改正法の一部施行期日・関係政令の整理（令和8年政令第379号・第380号）",
    "type": "government",
    "typeLabel": "一次資料・官報",
    "authority": "内閣",
    "publishedAt": "2026-12-16",
    "url": "https://www.kanpo.go.jp/20261216/20261216g00271/20261216g002710005f.html",
    "importance": "高",
    "whyImportant": "令和8年法律第60号附則第1条第2号に掲げる規定と関係政令の施行日を2031年4月1日とする。",
    "topics": [
      "workers-compensation-insurance-2026-reform"
    ]
  },
  {
    "id": "source-kanpo-wills-order377-20261216",
    "title": "民法等改正法の一部施行期日（令和8年政令第377号）",
    "type": "government",
    "typeLabel": "一次資料・官報",
    "authority": "内閣",
    "publishedAt": "2026-12-16",
    "url": "https://www.kanpo.go.jp/20261216/20261216g00271/pdf/20261216g00271full00010104.pdf#page=4",
    "importance": "高",
    "whyImportant": "令和8年法律第45号附則第1条第2号の施行期日を2027年6月1日とする。",
    "topics": []
  },
  {
    "id": "source-shugiin-wills-civil-code-act45-20260624",
    "title": "民法等の一部を改正する法律（令和8年法律第45号）",
    "type": "government",
    "typeLabel": "一次資料・衆議院掲載の制定法",
    "authority": "衆議院",
    "publishedAt": "2026-06-24",
    "url": "https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/22120260624045.htm",
    "importance": "高",
    "whyImportant": "遺言方式の改正内容と、附則第1条第2号・第3号の区別、附則第5条の経過措置。",
    "topics": []
  },
  {
    "id": "source-shugiin-civil-court-information-act49-20250530",
    "title": "民事裁判情報の活用の促進に関する法律（令和7年法律第49号）",
    "type": "government",
    "typeLabel": "一次資料・衆議院掲載の制定法",
    "authority": "衆議院",
    "publishedAt": "2025-05-30",
    "url": "https://www.shugiin.go.jp/Internet/itdb_housei.nsf/html/housei/21720250530049.htm",
    "importance": "高",
    "whyImportant": "附則第1条ただし書が後発施行に分ける条項と、公布から2年以内の政令指定という期日根拠。",
    "topics": [
      "whistleblower-internal-reporting",
      "civil-court-information-database"
    ]
  }
];
  const existing = window.SOURCE_DATA;
  if (records.some(r => existing.some(x => x.id === r.id))) throw new Error("Duplicate ID in LAW INDEX 2026-12-16");
  window.SOURCE_DATA = [...existing, ...records];
})();
