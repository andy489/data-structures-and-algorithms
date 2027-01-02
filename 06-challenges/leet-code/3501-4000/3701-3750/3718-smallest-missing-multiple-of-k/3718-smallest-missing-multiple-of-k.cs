// https://leetcode.com/problems/smallest-missing-multiple-of-k/

// Solution: Hash Set + Walk the Multiples — O(n) time, O(n) space
public class Solution {
    public int MissingMultiple(int[] nums, int k) {
        HashSet<int> present = new HashSet<int>(nums);
        int multiple = k;
        while (present.Contains(multiple)) {
            multiple += k;
        }
        return multiple;
    }
}
