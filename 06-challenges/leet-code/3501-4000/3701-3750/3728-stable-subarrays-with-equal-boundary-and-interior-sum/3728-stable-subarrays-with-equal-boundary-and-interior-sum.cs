// https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/

// Solution: Prefix Sums + Hash Map of (value, prefix) Pairs — O(n) time, O(n) space
public class Solution {
    public long CountStableSubarrays(int[] capacity) {
        int n = capacity.Length;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + capacity[i];
        }
        // left end l is keyed by (capacity[l], prefix[l + 1])
        Dictionary<(int, long), int> countByKey = new Dictionary<(int, long), int>();
        long ans = 0;
        for (int r = 2; r < n; r++) {
            int l = r - 2;
            var key = (capacity[l], prefix[l + 1]);
            countByKey[key] = countByKey.GetValueOrDefault(key) + 1;
            ans += countByKey.GetValueOrDefault((capacity[r], prefix[r] - capacity[r]));
        }
        return ans;
    }
}
