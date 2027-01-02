// https://leetcode.com/problems/prime-subset-selection-i/

// Solution: Sieve + Greedy Smallest Primes — O(n log log n) time, O(n) space
class Solution {
    public List<Integer> maxPrimes(int n, int s) {
        boolean[] composite = new boolean[n + 1];
        List<Integer> chosen = new ArrayList<>();
        long sum = 0;
        for (int i = 2; i <= n; i++) {
            if (composite[i]) {
                continue;
            }
            if (sum + i > s) {
                break;
            }
            sum += i;
            chosen.add(i);
            for (long j = (long) i * i; j <= n; j += i) {
                composite[(int) j] = true;
            }
        }

        return chosen;
    }
}
