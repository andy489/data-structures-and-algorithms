// https://leetcode.com/problems/minimum-string-length-after-balanced-removals/

// Solution: Count Difference — O(n) time, O(1) space
class Solution {
    public int minLengthAfterRemovals(String s) {
        int n = s.length();
        int countA = 0;
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == 'a') {
                countA++;
            }
        }
        return Math.abs(2 * countA - n); // |countA - countB|
    }
}
