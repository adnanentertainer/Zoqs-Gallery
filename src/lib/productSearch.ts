/** Fields searchProducts() actually reads -- generic over this (rather than
 * the full Product) so callers that only have a lightweight summary (e.g.
 * SearchTrigger's quick-match overlay, which doesn't need full product
 * payloads with images/variants) can reuse the same matching logic. */
interface SearchableProduct {
  name: string;
  categorySlug: string;
  material: string;
  occasion: string;
  color: string;
  tags: string[];
}

// Words that say nothing about which piece is wanted.
const IGNORED_WORDS = new Set([
  "a", "an", "and", "for", "girl", "in", "ke", "ki", "lady", "of", "or",
  "the", "with", "woman", "women",
]);

// Roman Urdu names and common misspellings too far from the catalogue's own
// word for the one-or-two-letter tolerance below to reach.
const ALIASES: Record<string, string> = {
  angoothi: "ring",
  anguthi: "ring",
  bali: "earring",
  baliyan: "earring",
  choori: "bangle",
  chooriyan: "bangle",
  churi: "bangle",
  churiyan: "bangle",
  haar: "necklace",
  jewelry: "jewellery",
  jhumkay: "jhumka",
  kangan: "bangle",
  neckless: "necklace",
  payal: "anklet",
  teeka: "tikka",
  tika: "tikka",
};

/** Lowercase words with accents and a plural ending removed, so "Pavé"
 * matches "pave" and "jhumkas" matches "jhumka". */
function toWords(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((word) => {
      if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
      if (word.length > 3 && /[^s]s$/.test(word)) return word.slice(0, -1);
      return word;
    });
}

/** Typing slips between two words: letters added, missed, changed, or two
 * neighbours swapped. */
function countTypos(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const changed = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + changed,
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

type WordMatcher = (typed: string, word: string) => boolean;

// Whole words and their beginnings, so suggestions work while typing but
// "ring" doesn't return every "earring".
const matchesStart: WordMatcher = (typed, word) =>
  word.startsWith(typed) || word === ALIASES[typed];

// The first letter has to be right: that keeps "nose" from finding "rose".
const matchesWithTypos: WordMatcher = (typed, word) => {
  if (matchesStart(typed, word)) return true;
  if (typed.length < 4 || typed[0] !== word[0]) return false;
  return countTypos(typed, word) <= (typed.length >= 7 ? 2 : 1);
};

/**
 * Products matching every word of the query, those matching by name first.
 * Spelling mistakes are only forgiven when nothing matches as typed, so a
 * correctly spelled search is never padded with near misses.
 */
export function searchProducts<T extends SearchableProduct>(
  products: T[],
  rawQuery: string,
): T[] {
  const allWords = toWords(rawQuery);
  const usefulWords = allWords.filter((word) => !IGNORED_WORDS.has(word));
  const typedWords = usefulWords.length > 0 ? usefulWords : allWords;
  if (typedWords.length === 0) return [];

  const candidates = products.map((product) => {
    const nameWords = toWords(product.name);
    const otherWords = toWords(
      [
        product.categorySlug,
        product.material,
        product.occasion,
        product.color,
        ...product.tags,
      ].join(" "),
    );
    return { product, nameWords, allWords: [...nameWords, ...otherWords] };
  });

  for (const matches of [matchesStart, matchesWithTypos]) {
    const matchesAll = (words: string[]) =>
      typedWords.every((typed) => words.some((word) => matches(typed, word)));

    const found = candidates.filter((candidate) => matchesAll(candidate.allWords));
    if (found.length === 0) continue;

    const byName = found.filter((candidate) => matchesAll(candidate.nameWords));
    const byOther = found.filter((candidate) => !byName.includes(candidate));
    return [...byName, ...byOther].map((candidate) => candidate.product);
  }

  return [];
}
