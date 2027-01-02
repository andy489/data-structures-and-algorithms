// https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/

// Solution: Greedy (First Occurrence Before a Larger Digit, Else Last Occurrence) — O(n) time, O(n) space
class Solution {
    public String removeDigit(String number, char digit) {
        int n = number.length();
        int last = -1;
        for (int i = 0; i < n; i++) {
            if (number.charAt(i) == digit) {
                if (i + 1 < n && number.charAt(i + 1) > digit) {
                    return number.substring(0, i) + number.substring(i + 1);
                }
                last = i;
            }
        }
        return number.substring(0, last) + number.substring(last + 1);
    }
}
