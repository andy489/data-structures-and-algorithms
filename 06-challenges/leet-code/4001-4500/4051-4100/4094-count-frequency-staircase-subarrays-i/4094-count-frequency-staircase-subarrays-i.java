// https://leetcode.com/problems/count-frequency-staircase-subarrays-i/

// Solution: Extend Every Start and Check Staircase Lengths — O(n * n) time, O(n + max(nums)) space
class Solution {
    public int countStaircase(int[] nums) {
        int n = nums.length;
        int[] countByValue = new int[100001];
        int[] firstSeen = new int[n];
        int res = 0;

        for (int i = 0; i < n; i++) {
            int distinct = 0;
            int k = 1;
            int target = 1;

            for (int j = i; j < n; j++) {
                int value = nums[j];
                if (countByValue[value] == 0) {
                    firstSeen[distinct++] = value;
                }
                countByValue[value]++;

                // only lengths 1, 3, 6, 10, ... can be a staircase
                if (j - i + 1 == target) {
                    if (distinct == k && isStaircase(countByValue, firstSeen, distinct)) {
                        res++;
                    }
                    k++;
                    target += k;
                }
            }

            for (int t = 0; t < distinct; t++) {
                countByValue[firstSeen[t]] = 0;
            }
        }

        return res;
    }

    private boolean isStaircase(int[] countByValue, int[] firstSeen, int distinct) {
        for (int t = 0; t < distinct; t++) {
            if (countByValue[firstSeen[t]] != t + 1) {
                return false;
            }
        }
        return true;
    }
}
