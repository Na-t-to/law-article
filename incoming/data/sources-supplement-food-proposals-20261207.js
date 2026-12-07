(() => {
  const rows = [
  {
    "id": "source-caa-supplement-labeling-consultation-235080089",
    "title": "サプリメント食品の表示に係る内閣府令案の意見募集（235080089）",
    "type": "government",
    "typeLabel": "行政資料・意見募集",
    "authority": "消費者庁",
    "publishedAt": "2026-12-07",
    "url": "https://public-comment.e-gov.go.jp/pcm/detail?CLASSNAME=PCMMSTDETAIL&Mode=0&id=235080089",
    "importance": "高",
    "whyImportant": "食品表示法に基づく改正案、提出方法、2027年1月12日23時59分の締切を確認できる。",
    "topics": []
  },
  {
    "id": "source-caa-supplement-labeling-draft-20261207",
    "title": "食品表示基準等の一部改正内閣府令案（サプリメント食品の表示）",
    "type": "government",
    "typeLabel": "行政資料・案文",
    "authority": "消費者庁",
    "publishedAt": "2026-12-07",
    "url": "https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000325120",
    "importance": "高",
    "whyImportant": "対象食品の定義と容器包装の表示事項、表示方法、附則の施行・経過措置の文言を確認できる。",
    "topics": []
  },
  {
    "id": "source-caa-supplement-gmp-consultation-235110036",
    "title": "サプリメント食品に係る規格基準の策定等の意見募集（235110036）",
    "type": "government",
    "typeLabel": "行政資料・意見募集",
    "authority": "消費者庁",
    "publishedAt": "2026-12-07",
    "url": "https://public-comment.e-gov.go.jp/servlet/Public?CLASSNAME=PCMMSTDETAIL&Mode=0&id=235110036",
    "importance": "高",
    "whyImportant": "食品衛生法に基づく二つの告示案と、2027年1月12日23時59分の締切を確認できる。",
    "topics": []
  },
  {
    "id": "source-caa-supplement-gmp-overview-20261207",
    "title": "サプリメント食品に係る規格基準の策定等について（概要）",
    "type": "government",
    "typeLabel": "行政資料・案文",
    "authority": "消費者庁",
    "publishedAt": "2026-12-07",
    "url": "https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000325008",
    "importance": "高",
    "whyImportant": "規格基準告示の改正と製造・加工の基準の制定を分けて示し、2027年4月の告示予定を確認できる。",
    "topics": []
  },
  {
    "id": "source-caa-supplement-definition-draft-20261207",
    "title": "食品、添加物等の規格基準の一部を改正する告示案（サプリメント食品）",
    "type": "government",
    "typeLabel": "行政資料・案文",
    "authority": "消費者庁",
    "publishedAt": "2026-12-07",
    "url": "https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000325009",
    "importance": "高",
    "whyImportant": "定義を置く第1 B第11款案、製造・加工の基準適合義務と附則の適用区分を確認できる。",
    "topics": []
  },
  {
    "id": "source-caa-supplement-gmp-draft-20261207",
    "title": "指定成分等含有食品及びサプリメント食品の製造又は加工の基準案",
    "type": "government",
    "typeLabel": "行政資料・案文",
    "authority": "消費者庁",
    "publishedAt": "2026-12-07",
    "url": "https://public-comment.e-gov.go.jp/pcm/download?seqNo=0000325010",
    "importance": "高",
    "whyImportant": "製造所ごとの責任者・文書・ロット管理等と、既存の指定成分等含有食品の基準の廃止に伴う取扱いを確認できる。",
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
