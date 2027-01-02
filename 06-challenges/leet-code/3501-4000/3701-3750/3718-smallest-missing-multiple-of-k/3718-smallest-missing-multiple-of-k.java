// https://leetcode.com/problems/smallest-missing-multiple-of-k/

// Solution: Hash Set + Walk the Multiples — O(n) time, O(n) space
class Solution {
    public int missingMultiple(int[] nums, int k) {
        Set<Integer> present = new HashSet<>();
        for (int x : nums) {
            present.add(x);
        }
        int multiple = k;
        while (present.contains(multiple)) {
            multiple += k;
        }
        return multiple;
    }
}
