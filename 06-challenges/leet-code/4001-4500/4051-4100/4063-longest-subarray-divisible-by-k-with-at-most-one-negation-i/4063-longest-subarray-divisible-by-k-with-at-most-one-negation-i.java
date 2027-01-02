// https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/

// Solution: Enumerate Subarrays with a Set of Negation Residues — O(n^2) time, O(n) space
class Solution {
    public int longestSubarray(int[] nums, int k) {
        int n = nums.length;
        int best = 0;

        for (int l = 0; l < n; l++) {
            int sumMod = 0;
            HashSet<Integer> doubledMods = new HashSet<>();

            for (int r = l; r < n; r++) {
                sumMod = ((sumMod + nums[r]) % k + k) % k;
                doubledMods.add(((2 * nums[r]) % k + k) % k);

                if (sumMod == 0 || doubledMods.contains(sumMod)) {
                    best = Math.max(best, r - l + 1);
                }
            }
        }

        return best;
    }
}
