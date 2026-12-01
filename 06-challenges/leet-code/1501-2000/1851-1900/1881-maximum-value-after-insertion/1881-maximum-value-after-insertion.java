// https://leetcode.com/problems/maximum-value-after-insertion/

// Solution: Greedy Linear Scan — O(n) time, O(n) space
class Solution {
    public String maxValue(String n, int x) {
        boolean negative = n.charAt(0) == '-';
        int len = n.length();
        int start = negative ? 1 : 0;
        for (int i = start; i < len; i++) {
            int digit = n.charAt(i) - '0';
            if ((!negative && digit < x) || (negative && digit > x)) {
                return n.substring(0, i) + x + n.substring(i);
            }
        }
        return n + x;
    }
}
