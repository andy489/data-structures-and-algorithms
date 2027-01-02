// https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/

// Solution: Count Unequal Adjacent Pairs per Value Pair — O(n) time, O(n) space
class Solution {
    public int maxEqualAdjacentPairs(int[] nums) {
        int equalPairs = 0;
        int bestGain = 0;
        HashMap<Long, Integer> gainByValuePair = new HashMap<>();
        for (int i = 0; i + 1 < nums.length; i++) {
            int a = nums[i];
            int b = nums[i + 1];
            if (a == b) {
                equalPairs++;
            } else {
                long key = (long) Math.min(a, b) * 1_000_000_001L + Math.max(a, b);
                int gain = gainByValuePair.merge(key, 1, Integer::sum);
                bestGain = Math.max(bestGain, gain);
            }
        }

        return equalPairs + bestGain;
    }
}
