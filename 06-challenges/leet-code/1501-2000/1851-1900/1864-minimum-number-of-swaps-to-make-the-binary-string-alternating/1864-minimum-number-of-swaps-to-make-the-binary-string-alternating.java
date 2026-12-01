// https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/

// Solution: Greedy Mismatch Count — O(n) time, O(1) space
class Solution {
    public int minSwaps(String s) {
        int n = s.length();
        int ones = 0;

        for (char c : s.toCharArray()) {
            if (c == '1') {
                ones++;
            }
        }

        int zeros = n - ones;

        if (n % 2 == 0) {
            if (ones != zeros) {
                return -1;
            }
            return Math.min(countMismatches(s, '0'), countMismatches(s, '1')) / 2;
        }

        if (Math.abs(ones - zeros) != 1) {
            return -1;
        }

        char startChar = ones > zeros ? '1' : '0';
        return countMismatches(s, startChar) / 2;
    }

    private int countMismatches(String s, char startChar) {
        int mismatches = 0;
        char expected = startChar;

        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) != expected) {
                mismatches++;
            }
            expected = expected == '0' ? '1' : '0';
        }

        return mismatches;
    }
}
