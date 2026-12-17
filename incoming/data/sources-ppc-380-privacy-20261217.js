(() => {
 const records = [
  {
    "id": "source-ppc-apppi-concrete-subrules-3-20261216",
    "title": "改正個人情報保護法・政令と規則の具体的な内容③（2026年12月16日決定）",
    "type": "government",
    "typeLabel": "一次資料・委員会決定資料",
    "authority": "個人情報保護委員会",
    "publishedAt": "2026-12-16",
    "url": "https://www.ppc.go.jp/files/pdf/261216_gutaitekinanaiyounitsuite_3.pdf",
    "importance": "高",
    "whyImportant": "連絡可能個人関連情報、オプトアウト提供時の確認・記録、課徴金の例外・算定・減額手続の具体化方針。",
    "topics": [
      "personal-information-protection-2026-amendment",
      "privacy-enforcement-breach-response"
    ]
  },
  {
    "id": "source-ppc-meeting-380-apppi-20261216",
    "title": "第380回個人情報保護委員会（2026年12月16日）",
    "type": "government",
    "typeLabel": "一次資料・委員会会合",
    "authority": "個人情報保護委員会",
    "publishedAt": "2026-12-16",
    "url": "https://www.ppc.go.jp/aboutus/minutes/2026/20261216/",
    "importance": "高",
    "whyImportant": "第380回の議題と配布資料を確認できる。掲載される事務局案は、改正法ページの決定資料と区別する。",
    "topics": [
      "personal-information-protection-2026-amendment"
    ]
  },
  {
    "id": "source-ppc-park24-and-times-guidance-20261216",
    "title": "パーク24株式会社及びタイムズモビリティ株式会社に対する個人情報保護法に基づく行政上の対応",
    "type": "government",
    "typeLabel": "一次資料・行政指導の公表資料",
    "authority": "個人情報保護委員会",
    "publishedAt": "2026-12-16",
    "url": "https://www.ppc.go.jp/files/pdf/261216_houdou.pdf",
    "importance": "高",
    "whyImportant": "パーク24について第23条の安全管理措置、タイムズモビリティについて第22条の消去努力を問題にし、第147条に基づき指導した事案。",
    "topics": [
      "privacy-enforcement-breach-response"
    ]
  }
];
 const current = window.SOURCE_DATA;
 if (records.some(r => current.some(x => x.id === r.id || x.url === r.url))) throw new Error("Duplicate LAW INDEX record");
 window.SOURCE_DATA = [...current, ...records];
})();
