// https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-ii/

// Solution: Prefix Residues with Lazily Paired Negation Classes — O(n + k^2) time, O(n + k) space
class Solution {
    public int longestSubarray(int[] nums, int k) {
        int n = nums.length;
        int[] first = new int[k];
        int[] best = new int[k];
        int[] ptr = new int[k];
        int[] order = new int[k];
        Arrays.fill(first, -1);
        Arrays.fill(best, -1);

        int cnt = 0;
        first[0] = 0;
        order[cnt++] = 0;

        int ans = 0;
        int prefMod = 0;
        for (int r = 1; r <= n; r++) {
            int m = r - 1;
            int c = ((2 * nums[m]) % k + k) % k;

            for (int i = ptr[c]; i < cnt; i++) {
                int res = order[i];
                int d = (res + c) % k;
                if (best[d] == -1 || first[res] < best[d]) {
                    best[d] = first[res];
                }
            }
            ptr[c] = cnt;

            prefMod = ((prefMod + nums[m]) % k + k) % k;
            if (first[prefMod] == -1) {
                first[prefMod] = r;
                order[cnt++] = prefMod;
            }

            ans = Math.max(ans, r - first[prefMod]);
            if (best[prefMod] != -1) {
                ans = Math.max(ans, r - best[prefMod]);
            }
        }

        return ans;
    }
}
