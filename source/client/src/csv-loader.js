// Minimal CSV loader that returns an array of { key, description }
export async function loadCsv(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to load CSV: ' + url);
  const text = await res.text();
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const rows = [];
  for (const line of lines) {
    const [key, ...rest] = line.split(',');
    rows.push({ key: key.trim(), description: rest.join(',').trim() });
  }
  return rows;
}


