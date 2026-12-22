(() => {
  const id = "civil-code-will-form-2026-phase-2";
  const source = "source-kanpo-supreme-court-rule17-20261222";
  const existing = window.REFORM_EVENT_DATA.find(x => x.id === id);
  if (!existing || existing.effectiveDate !== "2027-06-01" || existing.sourceIds.includes(source)) throw new Error("Unexpected will form phase 2 baseline");
  window.REFORM_EVENT_DATA = window.REFORM_EVENT_DATA.map(x => x.id !== id ? x : {
    ...x, sourceIds: [...x.sourceIds, source], formalSourceIds: [...x.formalSourceIds, source]
  });
})();
