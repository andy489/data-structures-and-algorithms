// https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/

// Solution: Circular Pair Count Minus the Cut Pair — O(n) time, O(1) space
public class Solution {
    public int CountRotations(string s, int k) {
        int n = s.Length;
        int cyclicPairs = 0; // equal adjacent pairs of the circular string, including (s[n-1], s[0])
        for (int i = 0; i < n; i++) {
            if (s[i] == s[(i + 1) % n]) {
                cyclicPairs++;
            }
        }
        int result = 0;
        for (int r = 0; r < n; r++) {
            // the rotation starting at r cuts the circle between s[r-1] and s[r]
            int cutPair = s[(r + n - 1) % n] == s[r] ? 1 : 0;
            if (cyclicPairs - cutPair == k) {
                result++;
            }
        }
        return result;
    }
}
