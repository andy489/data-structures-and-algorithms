// https://leetcode.com/problems/check-ascii-palindromic/

// Solution: Build the Binary String + Two Pointers — O(n) time, O(n) space
class Solution {
    public boolean isPalindromic(String s) {
        StringBuilder bits = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i);
            for (int b = 7; b >= 0; b--) {
                bits.append((c >> b) & 1);
            }
        }
        int lo = 0;
        int hi = bits.length() - 1;
        while (lo < hi) {
            if (bits.charAt(lo) != bits.charAt(hi)) {
                return false;
            }
            lo++;
            hi--;
        }
        return true;
    }
}
