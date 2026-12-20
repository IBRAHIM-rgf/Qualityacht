// « Destinations by Region » (client 2026-12-20) : les regions longues prennent 2 colonnes sur 3,
// et chaque ligne de la grille doit etre pleine. Chaque region longue est associee a la region
// courte la plus proche dans l'ordre d'origine ; les regions courtes restantes vont par 3.
// Les lignes gardent au mieux l'ordre d'origine.
export function packRegionRows(items, isWide) {
  const list = items.map((item, i) => ({ item, i, wide: !!isWide(item) }));
  const singles = list.filter((x) => !x.wide);
  const rows = [];
  for (const w of list.filter((x) => x.wide)) {
    if (!singles.length) { rows.push([w]); continue; }
    let best = 0;
    singles.forEach((s, k) => { if (Math.abs(s.i - w.i) < Math.abs(singles[best].i - w.i)) best = k; });
    const [s] = singles.splice(best, 1);
    rows.push([w, s].sort((a, b) => a.i - b.i));
  }
  for (let k = 0; k < singles.length; k += 3) rows.push(singles.slice(k, k + 3));
  rows.sort((a, b) => Math.min(...a.map((x) => x.i)) - Math.min(...b.map((x) => x.i)));
  return rows.flat().map((x) => x.item);
}
