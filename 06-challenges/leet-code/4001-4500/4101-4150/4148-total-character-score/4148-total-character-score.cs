// https://leetcode.com/problems/total-character-score/

// Solution: Limit Lookup + Counting — O(n + m) time, O(1) space
public class Solution {
    public int CalculateScore(string word, string chars, int[] limits) {
        int[] limitByChar = new int[26];
        for (int i = 0; i < chars.Length; i++) {
            limitByChar[chars[i] - 'a'] = limits[i];
        }
        int[] seenCount = new int[26];
        int score = 0;
        for (int i = 0; i < word.Length; i++) {
            int c = word[i] - 'a';
            if (seenCount[c] < limitByChar[c]) {
                score++;
            }
            seenCount[c]++;
        }
        return score;
    }
}
