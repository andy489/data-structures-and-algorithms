// https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/

// Solution: Presence Array + Range Scan — O(n + U) time, O(U) space
class Solution {
    public List<List<Integer>> findDisappearedNumbers(int[] nums, int lower, int upper) {
        boolean[] present = new boolean[upper + 1];
        for (int x : nums) {
            if (x <= upper) {
                present[x] = true;
            }
        }
        List<List<Integer>> ranges = new ArrayList<>();
        int v = lower;
        while (v <= upper) {
            if (present[v]) {
                v++;
                continue;
            }
            int start = v;
            while (v + 1 <= upper && !present[v + 1]) {
                v++;
            }
            ranges.add(Arrays.asList(start, v));
            v++;
        }
        return ranges;
    }
}
