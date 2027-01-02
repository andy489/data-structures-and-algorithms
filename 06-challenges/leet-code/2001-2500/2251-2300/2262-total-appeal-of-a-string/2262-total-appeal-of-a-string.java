// https://leetcode.com/problems/total-appeal-of-a-string/

// Solution: Count Each Character's Contribution — O(n) time, O(1) space
class Solution {
    public long appealSum(String s) {
        int n = s.length();
        int[] last = new int[26];
        Arrays.fill(last, -1);
        long total = 0;
        for (int i = 0; i < n; i++) {
            int c = s.charAt(i) - 'a';
            total += (long) (i - last[c]) * (n - i);
            last[c] = i;
        }
        return total;
    }
}
