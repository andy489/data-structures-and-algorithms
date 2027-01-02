// https://leetcode.com/problems/count-valid-prefixes/

// Solution: Running Counts — O(n) time, O(1) space
public class Solution {
    public int CountValidPrefixes(string s) {
        int zeros = 0;
        int ones = 0;
        int answer = 0;
        for (int i = 0; i < s.Length; i++) {
            if (s[i] == '0') {
                zeros++;
            } else {
                ones++;
            }
            if (Math.Abs(zeros - ones) <= 1) {
                answer++;
            }
        }
        return answer;
    }
}
