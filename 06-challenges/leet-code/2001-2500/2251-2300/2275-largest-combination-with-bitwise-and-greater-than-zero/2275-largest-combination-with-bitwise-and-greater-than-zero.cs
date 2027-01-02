// https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/

// Solution: Count Set Bits per Position — O(n * B) time, O(B) space
public class Solution {
    public int LargestCombination(int[] candidates) {
        int[] bitCount = new int[24]; // candidates[i] <= 10^7 < 2^24
        foreach (int candidate in candidates) {
            for (int b = 0; b < 24; b++) {
                if (((candidate >> b) & 1) == 1) {
                    bitCount[b]++;
                }
            }
        }
        int best = 0;
        foreach (int count in bitCount) {
            best = Math.Max(best, count);
        }
        return best;
    }
}
