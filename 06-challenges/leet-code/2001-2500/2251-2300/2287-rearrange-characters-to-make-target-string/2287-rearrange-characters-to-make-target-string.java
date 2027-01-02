// https://leetcode.com/problems/rearrange-characters-to-make-target-string/

// Solution: Letter Counting — O(n + m) time, O(1) space
class Solution {
    public int rearrangeCharacters(String s, String target) {
        int[] have = new int[26];
        int[] need = new int[26];
        for (int i = 0; i < s.length(); i++) {
            have[s.charAt(i) - 'a']++;
        }
        for (int i = 0; i < target.length(); i++) {
            need[target.charAt(i) - 'a']++;
        }
        int answer = Integer.MAX_VALUE;
        for (int c = 0; c < 26; c++) {
            if (need[c] > 0) {
                answer = Math.min(answer, have[c] / need[c]);
            }
        }
        return answer;
    }
}
