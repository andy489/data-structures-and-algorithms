// https://leetcode.com/problems/largest-3-same-digit-number-in-string/

// Solution: Single Scan — O(n) time, O(1) space
public class Solution {
    public string LargestGoodInteger(string num) {
        char best = '\0'; // largest digit that forms a triple, '\0' means none yet
        for (int i = 0; i + 2 < num.Length; i++) {
            if (num[i] == num[i + 1] && num[i] == num[i + 2] && num[i] > best) {
                best = num[i];
            }
        }
        if (best == '\0') {
            return "";
        }
        return new string(best, 3);
    }
}
