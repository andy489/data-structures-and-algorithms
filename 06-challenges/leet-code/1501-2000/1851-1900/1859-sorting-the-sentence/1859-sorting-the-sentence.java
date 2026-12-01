// https://leetcode.com/problems/sorting-the-sentence/

// Solution: Sort by Trailing Digit — O(n) time, O(n) space
class Solution {
    public String sortSentence(String s) {
        String[] words = s.split(" ");
        String[] sorted = new String[words.length];
        for (String word : words) {
            int pos = word.charAt(word.length() - 1) - '1';
            sorted[pos] = word.substring(0, word.length() - 1);
        }
        return String.join(" ", sorted);
    }
}
