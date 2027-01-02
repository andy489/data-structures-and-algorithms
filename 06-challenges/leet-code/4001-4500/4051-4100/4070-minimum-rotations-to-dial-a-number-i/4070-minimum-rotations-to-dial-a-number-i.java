// https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/

// Solution: Greedy Circular Distance — O(n) time, O(1) space
class Solution {
    public int minRotations(String s) {
        int pos = 0;
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            int digit = s.charAt(i) - '0';
            int diff = Math.abs(digit - pos);
            total += Math.min(diff, 10 - diff);
            pos = digit;
        }
        return total;
    }
}
