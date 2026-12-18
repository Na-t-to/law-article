(() => {
  const repairs = [
    ["ARTICLE_DATA", "article-cao-space-act-enactment-2026", "https://www8.cao.go.jp/space/application/eisei.html", "https://www8.cao.go.jp/space/application/space_activity/eisei/eisei.html"],
    ["SOURCE_DATA", "source-cao-space-act-enactment-2026", "https://www8.cao.go.jp/space/application/eisei.html", "https://www8.cao.go.jp/space/application/space_activity/eisei/eisei.html"],
    ["SOURCE_DATA", "source-mofa-designated-vessels-services-qa-20261002", "https://www.mofa.go.jp/mofaj/files/101096077.pdf", "https://www.mofa.go.jp/mofaj/files/101097332.pdf"]
  ];
  for (const [key,id,old,url] of repairs) {
    const hit = window[key].filter(x=>x.id===id);
    if (hit.length!==1 || ![old,url].includes(hit[0].url) || window[key].some(x=>x.id!==id&&x.url===url))
      throw new Error("Unexpected link baseline: "+id);
  }
  for (const [key,id,old,url] of repairs) {
    window[key] = window[key].map(x=>x.id===id?{...x,url,previousUrls:[...new Set([...(x.previousUrls||[]),old])]}:x);
  }
})();
