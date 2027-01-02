// https://leetcode.com/problems/percentage-of-letter-in-string/

// Solution: Count and Integer Division — O(n) time, O(1) space
class Solution {
    public int percentageLetter(String s, char letter) {
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == letter) {
                count++;
            }
        }
        return count * 100 / s.length();
    }
}
