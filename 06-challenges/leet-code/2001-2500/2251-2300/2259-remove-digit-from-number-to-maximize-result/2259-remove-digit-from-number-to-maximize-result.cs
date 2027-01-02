// https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/

// Solution: Greedy (First Occurrence Before a Larger Digit, Else Last Occurrence) — O(n) time, O(n) space
public class Solution {
    public string RemoveDigit(string number, char digit) {
        int n = number.Length;
        int last = -1;
        for (int i = 0; i < n; i++) {
            if (number[i] == digit) {
                if (i + 1 < n && number[i + 1] > digit) {
                    return number.Substring(0, i) + number.Substring(i + 1);
                }
                last = i;
            }
        }
        return number.Substring(0, last) + number.Substring(last + 1);
    }
}
