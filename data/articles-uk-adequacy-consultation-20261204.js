(() => {
  const rows = [
  {
    "id": "article-ppc-uk-adequacy-consultation-20261203",
    "title": "英国から受け取る個人データの補完的ルール案：1月3日まで意見募集",
    "publisher": "個人情報保護委員会",
    "publishedAt": "2026-12-03",
    "collectedAt": "2026-12-04",
    "url": "https://public-comment.e-gov.go.jp/pcm/detail?CLASSNAME=PCMMSTDETAIL&Mode=0&id=240000135",
    "sourceLabel": "一次資料・意見募集",
    "sourceType": "primary",
    "status": "adopted",
    "summary": "個人情報保護委員会は2026年12月3日、英国の十分性認定に基づいて英国域内から日本に移転された個人データの取扱いに関する補完的ルール案の意見募集を始めた。日英の相互認証を、現行の民間部門から学術研究分野と公的部門に広げる準備の一つ。受付締切は2027年1月3日23時59分（日本時間）。",
    "whyImportant": [
      "今回の案が対象とするのは、英国の十分性認定に基づいて英国域内から移転を受けたデータ。日本から英国への移転一般や、EUから受け取るデータのルールを変更する案ではない。",
      "案は要配慮個人情報、利用目的の特定・制限、外国にある第三者への提供、仮名加工情報を扱う。委員会は、学術研究分野には原則として民間部門と同じ規律が適用されるため、学術研究向けの補完的ルールを追加する必要はないと説明している。",
      "補完的ルールの公布・施行は2026年度中の予定。具体的な施行日や、拡大後の相互認証の発効日はこの公表では確定していない。"
    ],
    "audience": [
      "企業法務",
      "個人情報保護担当",
      "行政機関・研究機関のデータ管理担当"
    ],
    "audienceReason": "英国から個人データを受け取る事業者・行政機関等が、案の対象範囲と今後確認する資料を把握できる。",
    "categories": [
      "個人情報",
      "危機管理・コンプライアンス"
    ],
    "relatedTopics": [],
    "relatedIssues": [],
    "primarySourceIds": [
      "source-ppc-uk-adequacy-consultation-240000135",
      "source-ppc-uk-adequacy-supplement-explanation-20261202",
      "source-ppc-uk-adequacy-supplement-draft-20261202"
    ],
    "reformEventId": "uk-adequacy-supplementary-rules-2026",
    "reformStageAtPublication": "proposal",
    "reformStageSourceIds": [
      "source-ppc-uk-adequacy-consultation-240000135",
      "source-ppc-uk-adequacy-supplement-draft-20261202"
    ],
    "whatChanged": "英国から十分性認定に基づいて受け取るデータの補完的ルール案と意見募集を、2026年改正個人情報保護法の下位ルールとは別に収録。"
  }
];
  for (const row of rows) {
    const list = window.ARTICLE_DATA || [];
    const found = list.filter(x => x.id === row.id);
    if (found.length > 1 || (found.length && JSON.stringify(found[0]) !== JSON.stringify(row)) ||
        (row.url && list.some(x => x.id !== row.id && x.url === row.url))) throw new Error("Conflicting row: " + row.id);
    if (!found.length) window.ARTICLE_DATA = [...list, row];
  }
})();
