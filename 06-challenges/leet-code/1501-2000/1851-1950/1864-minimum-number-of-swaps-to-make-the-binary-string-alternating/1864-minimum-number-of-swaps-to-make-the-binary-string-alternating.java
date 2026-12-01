// https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/

// Solution: Greedy Count — O(n) time, O(1) space
class Solution {
    public int minSwaps(String s) {
        int ones = 0;
        for (char c : s.toCharArray()) {
            if (c == '1') {
                ones++;
            }
        }
        int zeros = s.length() - ones;
        if (Math.abs(ones - zeros) > 1) {
            return -1;
        }
        if (ones > zeros) {
            return countMismatches(s, '1') / 2;
        }
        if (zeros > ones) {
            return countMismatches(s, '0') / 2;
        }
        return Math.min(countMismatches(s, '0'), countMismatches(s, '1')) / 2;
    }

    private int countMismatches(String s, char startChar) {
        int mismatches = 0;
        char expected = startChar;
        for (char c : s.toCharArray()) {
            if (c != expected) {
                mismatches++;
            }
            expected = (expected == '0') ? '1' : '0';
        }
        return mismatches;
    }
}
