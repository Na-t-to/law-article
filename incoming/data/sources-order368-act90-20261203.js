(() => {

  const rows = [
  {
    "id": "source-kanpo-whistleblower-dbs-order368-20261202",
    "title": "公益通報者保護法別表第八号の法律を定める政令の一部を改正する政令（令和8年政令第368号）",
    "type": "government",
    "typeLabel": "一次資料・公布政令",
    "authority": "官報",
    "publishedAt": "2026-12-02",
    "url": "https://www.kanpo.go.jp/20261202/20261202g00261/20261202g002610013f.html",
    "importance": "高",
    "whyImportant": "官報号外第261号13頁。こども性暴力防止法を追加し、同法施行の日（2026年12月25日）に施行する。",
    "topics": [
      "whistleblower-internal-reporting",
      "child-sexual-violence-prevention-dbs"
    ]
  },
  {
    "id": "source-caa-whistleblower-dbs-order368-result-20261202",
    "title": "公益通報対象法律政令改正（こども性暴力防止法）の意見募集結果（235040017）",
    "type": "government",
    "typeLabel": "一次資料・意見募集結果",
    "authority": "消費者庁",
    "publishedAt": "2026-12-02",
    "url": "https://public-comment.e-gov.go.jp/servlet/Public?CLASSNAME=PCM1040&Mode=1&id=235040017",
    "importance": "高",
    "whyImportant": "12月2日の結果公示で政令第368号と案の修正なしを確認できる。",
    "topics": [
      "whistleblower-internal-reporting",
      "child-sexual-violence-prevention-dbs"
    ]
  },
  {
    "id": "source-kanpo-commercial-code-ebl-act90-20261202",
    "title": "商法及び国際海上物品運送法の一部を改正する法律（令和8年法律第90号）",
    "type": "government",
    "typeLabel": "一次資料・公布法",
    "authority": "官報",
    "publishedAt": "2026-12-02",
    "url": "https://www.kanpo.go.jp/20261202/20261202g00261/20261202g002610003f.html",
    "importance": "高",
    "whyImportant": "官報号外第261号3頁から掲載。商法に電子船荷証券記録・電子倉荷証券記録に関する規定を設ける。",
    "topics": [
      "electronic-bill-of-lading-trade-dx"
    ]
  },
  {
    "id": "source-kanpo-commercial-code-ebl-act90-supplement-20261202",
    "title": "商法及び国際海上物品運送法の一部を改正する法律（令和8年法律第90号）附則第1条（施行期日）",
    "type": "government",
    "typeLabel": "一次資料・公布法附則",
    "authority": "官報",
    "publishedAt": "2026-12-02",
    "url": "https://www.kanpo.go.jp/20261202/20261202g00261/20261202g002610010f.html",
    "importance": "高",
    "whyImportant": "官報号外第261号10頁。原則は公布から1年以内の政令指定日。附則第4条の経過措置の委任だけが公布日施行。",
    "topics": [
      "electronic-bill-of-lading-trade-dx"
    ]
  }
];
  for (const row of rows) {
    const list = window.SOURCE_DATA;
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.SOURCE_DATA = [...list, row];
  }
})();
