// https://leetcode.com/problems/maximize-sum-of-squares-of-digits/

// Solution: Greedy — Pack As Many 9s As Possible — O(num) time, O(num) space
class Solution {
    public String maxSumOfSquares(int num, int sum) {
        if (sum > 9 * num) {
            return "";
        }
        int nines = sum / 9;
        int rest = sum % 9;
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < nines; i++) {
            res.append('9');
        }
        if (rest > 0) {
            res.append((char) ('0' + rest));
        }
        while (res.length() < num) {
            res.append('0');
        }
        return res.toString();
    }
}
