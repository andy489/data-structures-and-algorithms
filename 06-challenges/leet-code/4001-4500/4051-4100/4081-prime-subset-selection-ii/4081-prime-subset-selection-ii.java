// https://leetcode.com/problems/prime-subset-selection-ii/

// Solution: Suffix Subset-Sum DP with Greedy Reconstruction — O(π(n) · s) time, O(π(n) · s) space
class Solution {
    public List<Integer> maxPrimeSubset(int n, int s) {
        List<Integer> primes = new ArrayList<>();
        for (int i = 2; i <= n; i++) {
            boolean isPrime = true;
            for (int d = 2; d * d <= i; d++) {
                if (i % d == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                primes.add(i);
            }
        }

        int m = primes.size();
        int inf = Integer.MAX_VALUE / 2;
        int[][] minCount = new int[m + 1][s + 1];
        for (int[] row : minCount) {
            Arrays.fill(row, inf);
        }
        minCount[m][0] = 0;
        for (int i = m - 1; i >= 0; i--) {
            int p = primes.get(i);
            for (int t = 0; t <= s; t++) {
                minCount[i][t] = minCount[i + 1][t];
                if (t >= p) {
                    minCount[i][t] = Math.min(minCount[i][t], minCount[i + 1][t - p] + 1);
                }
            }
        }

        int best = 0;
        for (int t = s; t >= 1; t--) {
            if (minCount[0][t] < inf) {
                best = t;
                break;
            }
        }
        if (best == 0) {
            return new ArrayList<>();
        }

        List<Integer> chosen = new ArrayList<>();
        int t = best;
        for (int i = 0; i < m; i++) {
            int p = primes.get(i);
            if (t >= p && minCount[i + 1][t - p] + 1 == minCount[i][t]) {
                chosen.add(p);
                t -= p;
            }
        }

        return chosen;
    }
}
