// https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/

// Solution: Count Mismatched Mirror Pairs — O(log n) time, O(log n) space
class Solution {
    public int minimumFlips(int n) {
        String s = Integer.toBinaryString(n);
        int len = s.length();
        int flips = 0;
        for (int i = 0; i < len / 2; i++) {
            if (s.charAt(i) != s.charAt(len - 1 - i)) {
                flips += 2; // both positions of a mismatched pair must be flipped
            }
        }
        return flips;
    }
}
