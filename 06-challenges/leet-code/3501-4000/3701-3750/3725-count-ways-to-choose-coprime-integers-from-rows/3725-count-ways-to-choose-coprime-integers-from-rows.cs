// https://leetcode.com/problems/count-ways-to-choose-coprime-integers-from-rows/

// Solution: Möbius Inversion — O(150 · m · n) time, O(1) space
public class Solution {
    public int CountCoprime(int[][] mat) {
        const int MOD = 1_000_000_007;
        const int MAX = 150;
        int[] mobius = new int[MAX + 1];
        mobius[1] = 1;
        for (int i = 1; i <= MAX; i++) {
            for (int j = 2 * i; j <= MAX; j += i) {
                mobius[j] -= mobius[i];
            }
        }
        long answer = 0;
        for (int d = 1; d <= MAX; d++) {
            if (mobius[d] == 0) {
                continue;
            }
            long ways = 1; // ways to pick one multiple of d from every row
            foreach (int[] row in mat) {
                int multiples = 0;
                foreach (int x in row) {
                    if (x % d == 0) {
                        multiples++;
                    }
                }
                ways = ways * multiples % MOD;
                if (ways == 0) {
                    break;
                }
            }
            answer += mobius[d] * ways;
        }
        return (int) (((answer % MOD) + MOD) % MOD);
    }
}
