// https://leetcode.com/problems/total-character-score/

// Solution: Limit Lookup + Counting — O(n + m) time, O(1) space
class Solution {
    public int calculateScore(String word, String chars, int[] limits) {
        int[] limitByChar = new int[26];
        for (int i = 0; i < chars.length(); i++) {
            limitByChar[chars.charAt(i) - 'a'] = limits[i];
        }
        int[] seenCount = new int[26];
        int score = 0;
        for (int i = 0; i < word.length(); i++) {
            int c = word.charAt(i) - 'a';
            if (seenCount[c] < limitByChar[c]) {
                score++;
            }
            seenCount[c]++;
        }
        return score;
    }
}
