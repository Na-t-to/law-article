(() => {
  const rows = [
  {
    "id": "article-moj-security-registration-draft-20261212",
    "title": "譲渡担保・所有権留保の登記手続案：申請書・添付書面をどう整えるか",
    "publisher": "法務省",
    "author": "法務省民事局",
    "publishedAt": "2026-12-12",
    "collectedAt": "2026-12-12",
    "url": "https://public-comment.e-gov.go.jp/pcm/detail?CLASSNAME=PCMMSTDETAIL&Mode=0&id=300080361",
    "sourceType": "primary",
    "sourceLabel": "一次資料・政令案／譲渡担保法の施行準備",
    "status": "adopted",
    "summary": "法務省は12月12日、譲渡担保法・整備法の施行に伴う関係政令の改正案を公示した。所有権留保や譲渡担保権等に関する登記を扱うため、動産・債権譲渡登記令の申請方法、記載・添付事項、証明書を請求できる利害関係人の範囲などを整備する。意見募集は2027年1月12日23時59分まで。改正政令の施行は概要で2027年12月予定とされている。",
    "whyImportant": [
      "申請方法（新旧対照条文の印刷頁3〜9）：書面による申請を定め、動産・債権譲渡登記等に加え、転譲渡担保権等の設定や順位変更の合意、根譲渡担保権等の分割譲渡など所定の種類は、書面と法務省令で定める電磁的記録媒体を提出する案。列挙された登記の申請方式の話で、オンライン申請の可否全般を決める記述ではない。",
      "申請時の証明（印刷頁3、9〜12）：相続などの一般承継があった場合に一般承継人が申請できる規定を設け、その証明書面を定める。根譲渡担保権の分割譲渡では、案が定める譲渡人等の承諾を証する書面または対抗できる裁判があったことを証する書面を添付する。登記の種類に応じて確認する資料が異なる。",
      "証明書の手数料（印刷頁17〜19）：動産譲渡登記ファイルの証明書について、複数の動産の登記事項を一括して証明するときの加算の対象に、所有権留保の目的となった動産も含める案。掲載の差分は対象文言であり、基本額の一律引上げではない。",
      "この案件は七つの政令を整備する案。2025年に公布された法律本体は別に確認する。案の概要にある2027年12月予定は、施行期日を特定する公布済みの政令や確定した申請様式ではない。"
    ],
    "audience": [
      "企業法務",
      "融資・与信管理担当",
      "譲渡担保・所有権留保の登記実務担当"
    ],
    "audienceReason": "担保契約の検討と、登記の種類ごとに揃える書面・データの検討を分けられる。",
    "categories": [
      "契約",
      "事業再生・金融"
    ],
    "relatedTopics": [
      "security-assignment-retention-title"
    ],
    "relatedIssues": [
      "security-assignment-statutory-rules",
      "security-assignment-root-security"
    ],
    "primarySourceIds": [
      "source-moj-security-registration-consultation-300080361",
      "source-moj-security-registration-draft-20261212",
      "source-moj-security-registration-overview-20261212"
    ],
    "reformEventId": "security-assignment-registration-rules-2026-proposal",
    "reformStageAtPublication": "proposal",
    "reformStageSourceIds": [
      "source-moj-security-registration-consultation-300080361",
      "source-moj-security-registration-draft-20261212"
    ],
    "whatChanged": "法律本体の制定イベントや既存の経過措置解説を残し、登記令等の改正案を別の改正イベントとして追加。法律本体の施行時期とテーマの確認日は変更していない。"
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
