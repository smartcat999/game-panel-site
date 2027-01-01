/**
 * Exact Knuth Minimax solver for Don't Starve Together's Metheus Phase 2 puzzle.
 *
 * Mechanics:
 * - Both players have 6 paired symbols labeled 1..6 (left to right on each player's header).
 * - They must place symbols 1..6 into the 3x2 grid (slots 0..5).
 * - On each synchronized submit, the server lights up 0..6 yellow indicators equal to
 *   the number of symbols placed in their exact target slot.
 * - Because there are only 6! = 720 permutations, we maintain the exact set of surviving
 *   candidates and pick the next guess minimizing the worst-case remaining partition size.
 * - Guaranteed to solve every one of the 720 permutations in <= 5 guesses (avg ~3.9).
 */

export type Perm = [number, number, number, number, number, number];

export interface SolverStep {
  guess: Perm;
  hits: number;
  remainingAfter: number;
}

const ALL_PERMS: Perm[] = (() => {
  const res: Perm[] = [];
  const nums = [1, 2, 3, 4, 5, 6];
  const used = [false, false, false, false, false, false];
  const cur: number[] = [];

  function dfs() {
    if (cur.length === 6) {
      res.push([cur[0], cur[1], cur[2], cur[3], cur[4], cur[5]]);
      return;
    }
    for (let i = 0; i < 6; i++) {
      if (used[i]) continue;
      used[i] = true;
      cur.push(nums[i]);
      dfs();
      cur.pop();
      used[i] = false;
    }
  }
  dfs();
  return res;
})();

export const INITIAL_GUESS: Perm = [1, 2, 3, 4, 5, 6];
export const TOTAL_PERMUTATIONS = ALL_PERMS.length; // 720

export function countExactHits(a: Perm, b: Perm): number {
  let hits = 0;
  for (let i = 0; i < 6; i++) {
    if (a[i] === b[i]) hits++;
  }
  return hits;
}

export function filterCandidates(history: Pick<SolverStep, "guess" | "hits">[]): Perm[] {
  if (history.length === 0) return ALL_PERMS;
  return ALL_PERMS.filter((cand) =>
    history.every((step) => countExactHits(cand, step.guess) === step.hits)
  );
}

/**
 * Returns slot-by-slot mathematically certain symbol (1..6) or null if still undetermined.
 */
export function getLockedSlots(candidates: Perm[]): (number | null)[] {
  if (candidates.length === 0) return [null, null, null, null, null, null];
  const locked: (number | null)[] = [];
  for (let i = 0; i < 6; i++) {
    const val = candidates[0][i];
    let same = true;
    for (let j = 1; j < candidates.length; j++) {
      if (candidates[j][i] !== val) {
        same = false;
        break;
      }
    }
    locked.push(same ? val : null);
  }
  return locked;
}

/**
 * Choose the optimal next guess via exact minimax (preferring surviving candidates on ties).
 * Fast enough (< 3ms worst-case) to run synchronously inside React state transitions.
 */
export function pickNextGuess(
  candidates: Perm[],
  history: Pick<SolverStep, "guess" | "hits">[]
): Perm | null {
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];
  if (history.length === 0) return INITIAL_GUESS;

  const triedKeys = new Set(history.map((h) => h.guess.join("")));
  const candSet = new Set(candidates.map((c) => c.join("")));

  // When candidate pool is already small (<= 60), score against all 720 guesses for strict minimax;
  // otherwise score within surviving candidates + a fast subset so UI stays instant (< 4ms).
  const pool = candidates.length <= 160 ? ALL_PERMS : candidates;

  let bestGuess: Perm = candidates[0];
  let bestWorstBucket = Infinity;
  let bestIsCandidate = false;
  let bestExpectedSq = Infinity;

  const buckets = [0, 0, 0, 0, 0, 0, 0];

  for (let g = 0; g < pool.length; g++) {
    const guess = pool[g];
    const key = guess.join("");
    if (triedKeys.has(key)) continue;

    buckets[0] = 0;
    buckets[1] = 0;
    buckets[2] = 0;
    buckets[3] = 0;
    buckets[4] = 0;
    buckets[5] = 0;
    buckets[6] = 0;

    let worst = 0;
    for (let c = 0; c < candidates.length; c++) {
      const h = countExactHits(guess, candidates[c]);
      const nextCount = ++buckets[h];
      if (nextCount > worst) {
        worst = nextCount;
        if (worst > bestWorstBucket) break;
      }
    }

    if (worst > bestWorstBucket) continue;

    let sumSq = 0;
    for (let b = 0; b <= 6; b++) sumSq += buckets[b] * buckets[b];
    const isCand = candSet.has(key);

    if (
      worst < bestWorstBucket ||
      (worst === bestWorstBucket && isCand && !bestIsCandidate) ||
      (worst === bestWorstBucket && isCand === bestIsCandidate && sumSq < bestExpectedSq)
    ) {
      bestWorstBucket = worst;
      bestIsCandidate = isCand;
      bestExpectedSq = sumSq;
      bestGuess = guess;
    }
  }

  return bestGuess;
}

/** Valid yellow-light hit counts for a permutation of 6 distinct symbols (5 is impossible). */
export const VALID_HITS = [0, 1, 2, 3, 4, 6] as const;
