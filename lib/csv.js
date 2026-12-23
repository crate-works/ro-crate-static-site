// A preview of a CSV file for the static preview page: the header and the first rows, rendered into the
// page as an HTML table when the page is built (browsers download CSV files rather than show them in a frame).

// Parse CSV text (RFC 4180: quoted fields may contain commas, newlines and doubled quotes) into rows
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          quoted = false;
        }
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += c;
    }
  }
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

// {header, rows, total}: the first row as the header, up to maxRows rows after it, and how many rows there are
export function csvPreview(text, maxRows = 10) {
  if (typeof text !== "string") return null;
  const [header, ...rows] = parseCsv(text.replace(/^\uFEFF/, ""));
  if (!header) return null;
  return { header, rows: rows.slice(0, maxRows), total: rows.length };
}
