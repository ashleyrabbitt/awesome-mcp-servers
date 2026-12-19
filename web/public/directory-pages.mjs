// The database caps each search request at 500. Keep only the last successful
// prefix and fetch subsequent rows using the database's stable sort order.
export async function directoryResults(search, limit, previous, active, fetcher = fetch) {
  const params = new URLSearchParams(search);
  const extend = previous?.search === search && previous.limit < limit;
  const rows = extend ? previous.items.slice() : [];
  let total = extend ? previous.total : Infinity;
  const seen = new Set(rows.map(t => t.id));
  let restarted = false;
  do {
    if (!active()) return null;
    const offset = rows.length;
    if (offset > 100000) throw new Error('Directory offset exceeds database limit');
    params.set('offset', offset);
    params.set('limit', Math.min(500, Math.max(12, limit - offset)));
    const response = await fetcher('/api/search?' + params);
    if (!response.ok) throw new Error('Directory search unavailable');
    const page = await response.json();
    if (!active()) return null;
    if (!Array.isArray(page.items) || !Number.isSafeInteger(page.total) || page.total < 0) {
      throw new Error('Invalid directory response');
    }
    // Publication or a ranking change can shift an existing page boundary.
    // Re-read once instead of dropping a new item or displaying repeats.
    if (offset && (total !== page.total || page.items.some(t => seen.has(t.id)))) {
      if (restarted) throw new Error('Directory changed during pagination');
      restarted = true;
      rows.length = 0;
      seen.clear();
      total = Infinity;
      continue;
    }
    total = page.total;
    if (!page.items.length && offset < total) throw new Error('Directory page did not advance');
    for (const item of page.items) {
      if (rows.length >= limit) break;
      if (!item.id || seen.has(item.id)) throw new Error('Invalid directory row');
      seen.add(item.id);
      rows.push(item);
    }
  } while (rows.length < Math.min(limit, total));
  return {search, limit, items:rows, total};
}
