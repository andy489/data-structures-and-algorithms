// https://leetcode.com/problems/largest-3-same-digit-number-in-string/

// Solution: Single Scan — O(n) time, O(1) space
class Solution {
    public String largestGoodInteger(String num) {
        char best = 0; // largest digit that forms a triple, 0 means none yet
        for (int i = 0; i + 2 < num.length(); i++) {
            char c = num.charAt(i);
            if (c == num.charAt(i + 1) && c == num.charAt(i + 2) && c > best) {
                best = c;
            }
        }
        if (best == 0) {
            return "";
        }
        return "" + best + best + best;
    }
}
