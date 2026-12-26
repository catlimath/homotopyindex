// Strict CSV reader for authored tables (RFC 4180 with stricter rules).
//
// - Fields are separated by commas and records by LF or CRLF. A lone carriage
//   return is an error.
// - A leading byte-order mark is ignored. One final line ending is allowed and does
//   not produce an empty last record; any other blank line is an error.
// - A quoted field starts with `"` at the start of the field and ends with `"`
//   followed by a comma, a line ending, or the end of the text. Inside it, `""` is a
//   literal quote, and commas and line endings are literal (CRLF becomes LF).
// - An unquoted field may not contain `"`. Whitespace is never trimmed.
// - Every record must have as many fields as the header.
//
// Errors are thrown with messages of the form `label:line: problem`, where line is
// the 1-based line on which the offending record or field starts.

// Records as { line, fields }, header first.
export function readCsvRecords(text, label = 'CSV') {
  if (typeof text !== 'string') throw new Error(`${label}: expected text, got ${typeof text}`);
  if (text.startsWith('\uFEFF')) text = text.slice(1);
  const fail = (line, message) => { throw new Error(`${label}:${line}: ${message}`); };
  if (text === '') fail(1, 'empty file; expected a header row');

  // Length of the line ending at position j, or 0 if there is none.
  const lineEnding = j => {
    if (text[j] === '\n') return 1;
    if (text[j] !== '\r') return 0;
    if (text[j + 1] === '\n') return 2;
    fail(line, 'carriage return without a following line feed');
  };

  const records = [];
  let line = 1;
  let i = 0;
  let fields = [];
  let recordLine = 1;
  let anyQuoted = false;

  while (true) {
    if (fields.length === 0) { recordLine = line; anyQuoted = false; }
    let value;
    if (text[i] === '"') {
      const startLine = line;
      anyQuoted = true;
      value = '';
      i++;
      while (true) {
        if (i >= text.length) fail(startLine, 'unterminated quoted field');
        if (text[i] === '"') {
          if (text[i + 1] === '"') { value += '"'; i += 2; continue; }
          i++;
          break;
        }
        const ending = lineEnding(i);
        if (ending) { value += '\n'; i += ending; line++; continue; }
        value += text[i++];
      }
      if (i < text.length && text[i] !== ',' && !lineEnding(i)) {
        fail(line, `unexpected ${JSON.stringify(text[i])} after a closing quote`);
      }
    } else {
      const start = i;
      while (i < text.length && text[i] !== ',' && !lineEnding(i)) {
        if (text[i] === '"') fail(line, 'quote inside an unquoted field; quote the whole field and double the inner quote');
        i++;
      }
      value = text.slice(start, i);
    }
    fields.push(value);

    if (text[i] === ',') { i++; continue; }
    // End of record: a line ending or the end of the text.
    if (fields.length === 1 && fields[0] === '' && !anyQuoted) fail(recordLine, 'blank line');
    records.push({ line: recordLine, fields });
    fields = [];
    if (i < text.length) { i += lineEnding(i); line++; }
    if (i >= text.length) break;
  }

  const width = records[0].fields.length;
  for (const record of records) {
    if (record.fields.length !== width) {
      fail(record.line, `expected ${width} fields as in the header, found ${record.fields.length}`);
    }
  }
  return records;
}

// Rows as arrays of strings, header first.
export function readCsv(text, label = 'CSV') {
  return readCsvRecords(text, label).map(record => record.fields);
}

// Inverse of readCsv: quotes a field only when it contains a comma, a quote or a line
// feed, or when the row is a single empty field. Uses LF line endings and a final
// newline. Rejects carriage returns, which readCsv would not return unchanged.
export function writeCsv(rows) {
  const quote = value => {
    if (typeof value !== 'string') throw new Error(`writeCsv: expected a string, got ${typeof value}`);
    if (value.includes('\r')) throw new Error('writeCsv: carriage return in a field');
    return /[",\n]/.test(value) ? '"' + value.replaceAll('"', '""') + '"' : value;
  };
  return rows.map(row => row.length === 1 && row[0] === '' ? '""' : row.map(quote).join(',')).join('\n') + '\n';
}
