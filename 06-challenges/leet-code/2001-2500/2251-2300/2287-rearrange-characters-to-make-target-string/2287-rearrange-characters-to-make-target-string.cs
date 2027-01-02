// https://leetcode.com/problems/rearrange-characters-to-make-target-string/

// Solution: Letter Counting — O(n + m) time, O(1) space
public class Solution {
    public int RearrangeCharacters(string s, string target) {
        int[] have = new int[26];
        int[] need = new int[26];
        foreach (char ch in s) {
            have[ch - 'a']++;
        }
        foreach (char ch in target) {
            need[ch - 'a']++;
        }
        int answer = int.MaxValue;
        for (int c = 0; c < 26; c++) {
            if (need[c] > 0) {
                answer = Math.Min(answer, have[c] / need[c]);
            }
        }
        return answer;
    }
}
