// https://leetcode.com/problems/count-shadow-pairs-i/

// Solution: Monotonic Stack of Equal-Value Groups — O(n) time, O(n) space
class Solution {
    public long shadowPairs(int[] nums) {
        int n = nums.length;
        int[] groupValue = new int[n];
        long[] groupCount = new long[n];
        long[] groupIndexSum = new long[n];
        int top = 0;
        long result = 0;

        for (int j = 0; j <= n; j++) {
            while (top > 0 && (j == n || groupValue[top - 1] > nums[j])) {
                top--;
                long c = groupCount[top];
                result += c * (j - 1) - groupIndexSum[top] - c * (c - 1) / 2;
            }
            if (j == n) {
                break;
            }
            if (top > 0 && groupValue[top - 1] == nums[j]) {
                groupCount[top - 1]++;
                groupIndexSum[top - 1] += j;
            } else {
                groupValue[top] = nums[j];
                groupCount[top] = 1;
                groupIndexSum[top] = j;
                top++;
            }
        }

        return result;
    }
}
