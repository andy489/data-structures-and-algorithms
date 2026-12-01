// https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/

// Solution: Digit Concatenation — O(n) time, O(1) space
class Solution {
    public boolean isSumEqual(String firstWord, String secondWord, String targetWord) {
        return wordValue(firstWord) + wordValue(secondWord) == wordValue(targetWord);
    }

    private int wordValue(String word) {
        int value = 0;
        for (char ch : word.toCharArray()) {
            value = value * 10 + (ch - 'a');
        }
        return value;
    }
}
