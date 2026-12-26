// Validate the two search-only YAML fields, including links to actual headings and table columns.
export const searchKeys = ['names', 'index'];
const text = value => typeof value === 'string' && !!value.trim() && !/[\r\n]/.test(value);

export function checkSearchFields(item, file) {
  const fail = message => { throw Error(`${file}: ${message}`); };
  for (const key of searchKeys) {
    if (!(key in item)) continue;
    if (!Array.isArray(item[key])) fail(`${key}: expected a list`);
    for (const entry of item[key]) {
      if (text(entry)) continue;
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) fail(`${key}: expected a term or a mapping`);
      const keys = Object.keys(entry).sort().join(' ');
      if (key === 'index' && keys === 'principal term' && text(entry.term) && typeof entry.principal === 'boolean') continue;
      if (key === 'names' && text(entry.name)) {
        if (keys === 'heading name' && item.blocks?.filter(b => b.heading === entry.heading).length === 1) continue;
        if (keys === 'column name' && item.table?.columns.filter(c => c === entry.column).length === 1) continue;
      }
      fail(`invalid ${key} entry or missing/ambiguous heading or column: ${JSON.stringify(entry)}`);
    }
  }
}
