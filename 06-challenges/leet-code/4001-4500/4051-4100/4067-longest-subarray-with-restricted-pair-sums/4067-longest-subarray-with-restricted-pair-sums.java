// https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/

// Solution: Sliding Window with Value Counts — O(n * V) time, O(V) space
class Solution {
    private int[] countByValue;
    private int maxVal;

    public int maxSubarray(int[] nums) {
        maxVal = 0;
        for (int x : nums) {
            maxVal = Math.max(maxVal, x);
        }
        countByValue = new int[maxVal + 1];

        int best = 0;
        int left = 0;
        for (int right = 0; right < nums.length; right++) {
            int v = nums[right];
            countByValue[v]++;
            while (hasViolation(v)) {
                countByValue[nums[left]]--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }

        return best;
    }

    // does the window contain a bad triple that uses the value v of the newest element?
    private boolean hasViolation(int v) {
        // v = a + b with a, b at two other indices
        for (int a = 1; a <= v / 2; a++) {
            int b = v - a;
            if (a == b) {
                if (countByValue[a] >= 2) {
                    return true;
                }
            } else if (countByValue[a] > 0 && countByValue[b] > 0) {
                return true;
            }
        }

        // v + b = c with b and c at two other indices
        for (int b = 1; b <= maxVal - v; b++) {
            int available = countByValue[b] - (b == v ? 1 : 0);
            if (available > 0 && countByValue[v + b] > 0) {
                return true;
            }
        }

        return false;
    }
}
