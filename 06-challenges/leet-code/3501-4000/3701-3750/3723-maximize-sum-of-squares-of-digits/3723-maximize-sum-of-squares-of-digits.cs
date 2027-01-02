// https://leetcode.com/problems/maximize-sum-of-squares-of-digits/

// Solution: Greedy — Pack As Many 9s As Possible — O(num) time, O(num) space
public class Solution {
    public string MaxSumOfSquares(int num, int sum) {
        if (sum > 9 * num) {
            return "";
        }
        int nines = sum / 9;
        int rest = sum % 9;
        StringBuilder res = new StringBuilder();
        res.Append('9', nines);
        if (rest > 0) {
            res.Append((char) ('0' + rest));
        }
        res.Append('0', num - res.Length);
        return res.ToString();
    }
}
