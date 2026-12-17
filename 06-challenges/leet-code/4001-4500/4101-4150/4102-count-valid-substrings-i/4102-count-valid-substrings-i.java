// https://leetcode.com/problems/count-valid-substrings-i/

// Solution: Last Occurrence of "abc" per End Index — O(n) time, O(1) space
class Solution {
    public long countValidSubstrings(String s) {
        int n = s.length();
        long ans = 0;
        int last = -1; // start index of the latest "abc" ending at or before j
        for (int j = 0; j < n; j++) {
            if (j >= 2 && s.charAt(j - 2) == 'a' && s.charAt(j - 1) == 'b' && s.charAt(j) == 'c') {
                last = j - 2;
            }
            ans += j - last;
        }
        return ans;
    }
}
