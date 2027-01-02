// https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/

// Solution: Prefix Sums + Hash Map of (value, prefix) Pairs — O(n) time, O(n) space
class Solution {
    public long countStableSubarrays(int[] capacity) {
        int n = capacity.length;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + capacity[i];
        }
        // left end l is keyed by (capacity[l], prefix[l + 1])
        Map<Integer, Map<Long, Integer>> countByValue = new HashMap<>();
        long ans = 0;
        for (int r = 2; r < n; r++) {
            int l = r - 2;
            countByValue.computeIfAbsent(capacity[l], k -> new HashMap<>()).merge(prefix[l + 1], 1, Integer::sum);
            Map<Long, Integer> countByPrefix = countByValue.get(capacity[r]);
            if (countByPrefix != null) {
                Integer matches = countByPrefix.get(prefix[r] - capacity[r]);
                if (matches != null) {
                    ans += matches;
                }
            }
        }
        return ans;
    }
}
