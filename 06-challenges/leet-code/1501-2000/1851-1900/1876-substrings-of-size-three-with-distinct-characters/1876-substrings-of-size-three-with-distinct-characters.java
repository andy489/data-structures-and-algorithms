// https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/

// Solution: Sliding Window — O(n) time, O(1) space
class Solution {
    public int countGoodSubstrings(String s) {
        int count = 0;
        for (int i = 0; i + 2 < s.length(); i++) {
            if (s.charAt(i) != s.charAt(i + 1) &&
                s.charAt(i + 1) != s.charAt(i + 2) &&
                s.charAt(i) != s.charAt(i + 2)) {
                count++;
            }
        }
        return count;
    }
}
