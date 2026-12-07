// https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/

// Solution: Greedy — O(n) time, O(1) space

class Solution {
    public int minimumBuckets(String hamsters) {
        char[] h = hamsters.toCharArray();
        int n = h.length, count = 0;

        for (int i = 0; i < n; i++) {
            if (h[i] == 'H') {

                // Already fed by the left bucket
                if (i > 0 && h[i - 1] == 'B') {
                    continue;
                }

                // Place bucket on the right if possible
                if (i + 1 < n && h[i + 1] == '.') {
                    h[i + 1] = 'B';
                    count++;
                }
                // Otherwise place bucket on the left
                else if (i > 0 && h[i - 1] == '.') {
                    h[i - 1] = 'B';
                    count++;
                }
                else {
                    return -1;
                }
            }
        }

        return count;
    }
}
