import type { Product } from "./types";

const normalize = (value: string): string =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const levenshtein = (a: string, b: string): number => {
  const dp = Array.from({ length: a.length + 1 }, () =>
    Array.from({ length: b.length + 1 }, () => 0),
  );
  for (let i = 0; i <= a.length; i += 1) dp[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) dp[0][j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      );
    }
  }
  return dp[a.length][b.length];
};

export const fuzzySearchProducts = (query: string, allProducts: Product[]): Product[] => {
  const q = normalize(query);
  if (!q) return [];

  const scored = allProducts.map((product) => {
    const haystack = normalize(`${product.name} ${product.brand} ${product.sku}`);
    if (haystack.includes(q)) {
      return { product, score: 0 };
    }

    const tokenScores = haystack
      .split(" ")
      .filter(Boolean)
      .map((token) => levenshtein(q, token));
    const score = Math.min(...tokenScores, 99);
    return { product, score };
  });

  return scored
    .filter((item) => item.score <= Math.max(2, Math.floor(q.length / 3)))
    .sort((a, b) => a.score - b.score)
    .slice(0, 6)
    .map((item) => item.product);
};
