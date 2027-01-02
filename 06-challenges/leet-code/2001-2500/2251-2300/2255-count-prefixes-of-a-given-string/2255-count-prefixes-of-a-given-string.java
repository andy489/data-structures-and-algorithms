// https://leetcode.com/problems/count-prefixes-of-a-given-string/

// Solution: Direct Prefix Check — O(w * L) time, O(1) space
class Solution {
    public int countPrefixes(String[] words, String s) {
        int count = 0;
        for (String word : words) {
            if (s.startsWith(word)) {
                count++;
            }
        }
        return count;
    }
}
