(() => {
  const item = {
  "id": "article-shugiin-beneficial-ownership-enactment-20261215",
  "title": "実質的支配者の届出法が成立：既存法人等の30日は施行日から",
  "publisher": "参議院",
  "author": "参議院",
  "publishedAt": "2026-12-11",
  "collectedAt": "2026-12-15",
  "url": "https://www.sangiin.go.jp/japanese/joho1/kousei/gian/222/meisai/m222080222019.htm",
  "sourceType": "primary",
  "sourceLabel": "一次資料・参議院議案情報（12月11日議決）",
  "status": "adopted",
  "summary": "実質的支配者の情報の把握・届出を定める法律と関連する整備法は、2026年12月11日に参議院本会議で可決され、成立した。対象となる既存法人等の初回届出は本則施行日から30日以内。成立日から30日ではない。12月15日の確認時点では、衆議院の議案審議経過に公布日・法律番号の記載はない。",
  "whyImportant": [
    "誰が届け出るか（第2・3・5条）：対象法人等が、自らの実質的支配者に関する情報を把握し、最新に保つための措置を取り、法務大臣に届け出る。法律上の上場会社等を除き、一定の外国法人等や投資事業有限責任組合・有限責任事業組合も対象に含む。",
    "30日を数える日（第5・6条、附則第2条）：施行時に既に存在する対象法人等は本則施行日。施行後に成立する対象国内法人等は成立日。ファイルに記録された事項の変更や誤りは原則として知った日。先行届出をした法人等が施行前に変更・誤りを知った場合は、本則施行日から数える。",
    "先行届出と本則は別の日（附則第1・2条）：本則施行日は公布から1年6か月以内、先行届出の開始日は公布から1年以内の範囲で、それぞれ政令が定める。今回確認した資料では具体的な日付は分からない。",
    "取引時確認とは別（本体第10～12条、整備法第7条）：整備法は犯収法上の取引時確認を見直す。新設される情報ファイルは一般公開される台帳ではなく、請求できる者と利用目的が限られる。",
    "実務上の準備：自社・グループ内の対象候補を洗い出し、支配関係の根拠資料と、変更を把握して届出担当へ伝える経路を確認しておく。様式、添付情報、受付開始日は政省令と法務省の案内を確認する。"
  ],
  "audience": [
    "企業法務",
    "総務・グループ会社管理",
    "コンプライアンス担当",
    "組合の運営担当"
  ],
  "audienceReason": "既存の取引時確認と分けて、自社やグループ会社の初回・変更届出を準備するため。",
  "categories": [
    "危機管理・コンプライアンス",
    "会社法・ガバナンス"
  ],
  "relatedTopics": [
    "aml-kyc-criminal-proceeds"
  ],
  "relatedIssues": [],
  "primarySourceIds": [
    "source-shugiin-222-bill-19-progress-20261124",
    "source-shugiin-222-bill-19-text-20261023",
    "source-shugiin-222-bill-20-progress-20261124",
    "source-shugiin-222-bill-20-text-20261023"
  ],
  "reformEventId": "beneficial-ownership-reporting-law-2026",
  "reformStageAtPublication": "finalized_pending",
  "reformStageSourceIds": [
    "source-shugiin-222-bill-19-progress-20261124",
    "source-shugiin-222-bill-20-progress-20261124"
  ],
  "whatChanged": "11月24日の衆院通過を追った既存記事に続き、第222回国会の閣法第19・20号が12月11日に成立したことを確認。公布や施行とは区別して登録。"
};
  const list = window.ARTICLE_DATA || [];
  if (list.some(old => old.id === item.id || old.url === item.url)) throw new Error("Duplicate article: " + item.id);
  window.ARTICLE_DATA = [...list, item];
})();
