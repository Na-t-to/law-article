(() => {
  const rows = [
  {
    "id": "source-ppc-uk-adequacy-consultation-240000135",
    "url": "https://public-comment.e-gov.go.jp/pcm/detail?CLASSNAME=PCMMSTDETAIL&Mode=0&id=240000135",
    "title": "英国十分性認定に基づく個人データ移転の補完的ルール案：意見募集（240000135）",
    "type": "government",
    "typeLabel": "一次資料・意見募集",
    "authority": "個人情報保護委員会",
    "publishedAt": "2026-12-03",
    "importance": "高",
    "whyImportant": "12月3日公示。受付締切は2027年1月3日23時59分（日本時間）。",
    "topics": []
  },
  {
    "id": "source-ppc-uk-adequacy-supplement-explanation-20261202",
    "url": "https://www.ppc.go.jp/files/pdf/261202_shiryou-1-1.pdf",
    "title": "第378回個人情報保護委員会 資料1-1：日英相互認証の拡大と補完的ルール案の概要",
    "type": "government",
    "typeLabel": "一次資料・委員会資料",
    "authority": "個人情報保護委員会",
    "publishedAt": "2026-12-02",
    "importance": "高",
    "whyImportant": "現行の対象範囲、今回の案が適用されるデータ、公布・施行予定を説明。",
    "topics": []
  },
  {
    "id": "source-ppc-uk-adequacy-supplement-draft-20261202",
    "url": "https://www.ppc.go.jp/files/pdf/261202_shiryou-1-2.pdf",
    "title": "第378回個人情報保護委員会 資料1-2：英国十分性認定による個人データ移転の補完的ルール案",
    "type": "government",
    "typeLabel": "一次資料・告示案",
    "authority": "個人情報保護委員会",
    "publishedAt": "2026-12-02",
    "importance": "高",
    "whyImportant": "要配慮個人情報、利用目的、外国にある第三者への提供、仮名加工情報について、民間と公的部門を含む案文を確認できる。",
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
