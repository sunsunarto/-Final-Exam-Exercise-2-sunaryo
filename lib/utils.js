export function filterByTitle(items, query) {
  if (!query) return items;
  const q = query.toLowerCase();
  return items.filter((item) => item.title?.toLowerCase().includes(q));
}

export function filterByCategory(items, category) {
  if (!category) return items;
  return items.filter((item) => item.category === category);
}

export function toCSV(rows, headers) {
  const headerLine = headers.join(',');
  const bodyLines = rows.map((row) =>
    headers.map((h) => JSON.stringify(row[h] ?? '')).join(',')
  );
  return [headerLine, ...bodyLines].join('\n');
}
