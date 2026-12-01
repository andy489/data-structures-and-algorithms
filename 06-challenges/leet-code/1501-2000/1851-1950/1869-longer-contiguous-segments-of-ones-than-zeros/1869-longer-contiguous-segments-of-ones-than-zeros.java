// https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

// Solution: Single Pass Max Run — O(n) time, O(1) space
class Solution {
    public boolean checkZeroOnes(String s) {
        int maxOnes = 0, maxZeros = 0;
        int cur = 1;
        for (int i = 1; i < s.length(); i++) {
            if (s.charAt(i) == s.charAt(i - 1)) {
                cur++;
            } else {
                cur = 1;
            }
            if (s.charAt(i) == '1') {
                maxOnes = Math.max(maxOnes, cur);
            } else {
                maxZeros = Math.max(maxZeros, cur);
            }
        }
        if (s.length() > 0) {
            if (s.charAt(0) == '1') {
                maxOnes = Math.max(maxOnes, 1);
            } else {
                maxZeros = Math.max(maxZeros, 1);
            }
        }
        return maxOnes > maxZeros;
    }
}
