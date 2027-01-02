// https://leetcode.com/problems/count-valid-prefixes/

// Solution: Running Counts — O(n) time, O(1) space
class Solution {
    public int countValidPrefixes(String s) {
        int zeros = 0;
        int ones = 0;
        int answer = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '0') {
                zeros++;
            } else {
                ones++;
            }
            if (Math.abs(zeros - ones) <= 1) {
                answer++;
            }
        }
        return answer;
    }
}
