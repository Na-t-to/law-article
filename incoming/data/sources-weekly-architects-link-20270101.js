(() => {
  const id = 'source-mlit-architects-act-amendment-text-20260731';
  const prev = 'https://www.mlit.go.jp/jutakukentiku/build/content/002015487.pdf';
  const next = 'https://www.mlit.go.jp/jutakukentiku/build/content/002027818.pdf';
  const rows = window.SOURCE_DATA;
  const record = rows.find(x => x.id === id);
  if (!record || ![prev,next].includes(record.url) || rows.some(x=>x.id!==id&&x.url===next)) throw new Error('Architects Act source baseline changed');
  if (record.url === next) return;
  record.url = next;
  record.previousUrls = [...new Set([...(record.previousUrls || []), prev])];
})();
