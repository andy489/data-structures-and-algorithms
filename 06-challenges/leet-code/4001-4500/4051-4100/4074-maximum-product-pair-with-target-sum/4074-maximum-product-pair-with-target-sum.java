// https://leetcode.com/problems/maximum-product-pair-with-target-sum/

// Solution: Hash Map of Value to Index — O(n) time, O(n) space
class Solution {
    public int[] maxProductPair(int[] nums, int target) {
        HashMap<Integer, Integer> indexByValue = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            indexByValue.put(nums[i], i);
        }

        int[] result = {-1, -1};
        int best = 0;
        boolean found = false;

        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (need < nums[i] && indexByValue.containsKey(need)) {
                int product = nums[i] * need;
                if (!found || product > best) {
                    found = true;
                    best = product;
                    result[0] = i;
                    result[1] = indexByValue.get(need);
                }
            }
        }

        return result;
    }
}
