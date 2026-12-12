(() => {
  const rows = [
  {
    "id": "source-moj-security-registration-consultation-300080361",
    "title": "譲渡担保法・整備法の施行に伴う関係政令の整備等に関する政令案への意見募集（300080361）",
    "url": "https://public-comment.e-gov.go.jp/pcm/detail?CLASSNAME=PCMMSTDETAIL&Mode=0&id=300080361",
    "publishedAt": "2026-12-12",
    "type": "government",
    "typeLabel": "一次資料・意見募集",
    "authority": "法務省民事局",
    "importance": "高",
    "topics": [
      "security-assignment-retention-title"
    ],
    "whyImportant": "法務省が2026年12月12日に案を公示。意見受付の締切は2027年1月12日23時59分。"
  },
  {
    "id": "source-moj-security-registration-draft-20261212",
    "title": "譲渡担保法・整備法の施行に伴う関係政令の整備等に関する政令案（新旧対照条文）",
    "url": "https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000325492",
    "publishedAt": "2026-12-12",
    "type": "government",
    "typeLabel": "一次資料・新旧対照条文案",
    "authority": "法務省民事局",
    "importance": "高",
    "topics": [
      "security-assignment-retention-title"
    ],
    "whyImportant": "動産・債権譲渡登記令と登記手数料令を含む七つの政令の改正案。登記申請の方式、添付書面や、利害関係人の範囲などを確認できる。"
  },
  {
    "id": "source-moj-security-registration-overview-20261212",
    "title": "譲渡担保法・整備法の施行に伴う関係政令の整備等に関する政令案（概要）",
    "url": "https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000325493",
    "publishedAt": "2026-12-12",
    "type": "government",
    "typeLabel": "一次資料・政令案概要",
    "authority": "法務省民事局",
    "importance": "高",
    "topics": [
      "security-assignment-retention-title"
    ],
    "whyImportant": "法務省が改正対象と施行時期の見込みを示す。2027年12月はこの政令案の予定で、確定した施行日ではない。"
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
