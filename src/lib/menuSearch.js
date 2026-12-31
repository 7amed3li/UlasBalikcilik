// Turkish-aware menu search folding. Visitors type "levrek", "IZGARA",
// "izgara", "cipura" or "ÇİPURA" interchangeably; a plain toLowerCase
// misses the dotted/dotless I pair (I -> ı, İ -> i) and every diacritic.
// Folding both the query and the haystack the same way makes all of
// those spellings match, in every site language, without touching the
// displayed Turkish dish names.
const FOLD_MAP = {
  ı: "i",
  ş: "s",
  ğ: "g",
  ü: "u",
  ö: "o",
  ç: "c",
  â: "a",
  î: "i",
  û: "u",
  ß: "ss",
};

export function foldForSearch(value) {
  return String(value || "")
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ışğüöçâîûß]/g, (ch) => FOLD_MAP[ch] || ch)
    .replace(/\s+/g, " ")
    .trim();
}

// Every whitespace-separated query token must appear in at least one
// field, so "levrek izgara" matches a dish whose name carries one
// token and whose category carries the other.
export function matchesMenuSearch(query, fields) {
  const foldedQuery = foldForSearch(query);
  if (!foldedQuery) return true;
  const haystack = (fields || []).map(foldForSearch).filter(Boolean);
  return foldedQuery
    .split(" ")
    .every((token) => haystack.some((field) => field.includes(token)));
}
