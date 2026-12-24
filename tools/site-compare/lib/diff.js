// Compares two lists in order and returns the pairs that differ: { a, b }, where a or b is null when
// the item exists on one side only.
const lcsMatches = (a, b, same) => {
  let start = 0;
  while (start < a.length && start < b.length && same(a[start], b[start])) start++;
  let endA = a.length, endB = b.length;
  while (endA > start && endB > start && same(a[endA - 1], b[endB - 1])) { endA--; endB--; }
  const n = endA - start, m = endB - start;
  const matches = [];
  for (let i = 0; i < start; i++) matches.push([i, i]);
  if (n && m) {
    const table = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        table[i][j] = same(a[start + i], b[start + j]) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
      }
    }
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (same(a[start + i], b[start + j])) { matches.push([start + i, start + j]); i++; j++; }
      else if (table[i + 1][j] >= table[i][j + 1]) i++;
      else j++;
    }
  }
  for (let i = endA, j = endB; i < a.length; i++, j++) matches.push([i, j]);
  return matches;
};

// Items between two matches form a hunk. "loose" is a weaker comparison that finds the changed items
// inside it; without it, items are paired one to one when both sides have the same number of them,
// and are listed separately otherwise: a pair of unrelated texts would only mislead.
const alignHunk = (a, b, loose) => {
  const single = [...a.map(item => ({ a: item, b: null })), ...b.map(item => ({ a: null, b: item }))];
  if (loose && a.length && b.length) return align(a, b, loose).map(pair => ({ ...pair, matched: false }));
  const pairs = !loose && a.length === b.length ? a.map((item, i) => ({ a: item, b: b[i] })) : single;
  return pairs.map(pair => ({ ...pair, matched: false }));
};

const align = (a, b, same, loose) => {
  const pairs = [];
  let i = 0, j = 0;
  for (const [mi, mj] of [...lcsMatches(a, b, same), [a.length, b.length]]) {
    if (i < mi || j < mj) pairs.push(...alignHunk(a.slice(i, mi), b.slice(j, mj), loose));
    if (mi < a.length) { pairs.push({ a: a[mi], b: b[mj], matched: true }); i = mi + 1; j = mj + 1; }
  }
  return pairs;
};

const diffLists = (a, b, same = (x, y) => x === y) =>
  align(a, b, same).filter(pair => !pair.matched).map(pair => ({ a: pair.a, b: pair.b }));

module.exports = { align, diffLists };
