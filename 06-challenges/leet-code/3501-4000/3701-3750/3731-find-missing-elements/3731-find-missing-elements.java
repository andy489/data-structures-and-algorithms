// https://leetcode.com/problems/find-missing-elements/

// Solution: Presence Array over the Value Range — O(n + V) time, O(V) space
class Solution {
    public List<Integer> findMissingElements(int[] nums) {
        int lo = Integer.MAX_VALUE;
        int hi = Integer.MIN_VALUE;
        for (int x : nums) {
            lo = Math.min(lo, x);
            hi = Math.max(hi, x);
        }
        boolean[] present = new boolean[hi + 1];
        for (int x : nums) {
            present[x] = true;
        }
        List<Integer> missing = new ArrayList<>();
        for (int v = lo + 1; v < hi; v++) {
            if (!present[v]) {
                missing.add(v);
            }
        }
        return missing;
    }
}
