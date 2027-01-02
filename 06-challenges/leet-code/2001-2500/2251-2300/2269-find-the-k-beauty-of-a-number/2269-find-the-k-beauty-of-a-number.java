// https://leetcode.com/problems/find-the-k-beauty-of-a-number/

// Solution: Sliding Window over the Digit String — O(d · k) time, O(d) space
class Solution {
    public int divisorSubstrings(int num, int k) {
        String s = String.valueOf(num);
        int count = 0;
        for (int i = 0; i + k <= s.length(); i++) {
            int sub = Integer.parseInt(s.substring(i, i + k));
            if (sub != 0 && num % sub == 0) {
                count++;
            }
        }
        return count;
    }
}

// Solution 2: Arithmetic Windows (No Strings) — O(d) time, O(1) space
class Solution2 {
    public int divisorSubstrings(int num, int k) {
        int digits = 0;
        for (int x = num; x > 0; x /= 10) {
            digits++;
        }
        long mod = 1;
        for (int i = 0; i < k; i++) {
            mod *= 10;
        }
        int count = 0;
        int rest = num;
        for (int i = 0; i + k <= digits; i++) {
            int sub = (int) (rest % mod);
            if (sub != 0 && num % sub == 0) {
                count++;
            }
            rest /= 10;
        }
        return count;
    }
}
