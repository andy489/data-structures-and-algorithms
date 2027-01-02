// https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/

// Solution: Count Set Bits per Position — O(n * B) time, O(B) space
class Solution {
    public int largestCombination(int[] candidates) {
        int[] bitCount = new int[24]; // candidates[i] <= 10^7 < 2^24
        for (int candidate : candidates) {
            for (int b = 0; b < 24; b++) {
                if (((candidate >> b) & 1) == 1) {
                    bitCount[b]++;
                }
            }
        }
        int best = 0;
        for (int count : bitCount) {
            best = Math.max(best, count);
        }
        return best;
    }
}
