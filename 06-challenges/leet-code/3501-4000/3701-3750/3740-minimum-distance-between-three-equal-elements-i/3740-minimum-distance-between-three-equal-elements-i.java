// https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/

// Solution: Brute Force over Triples — O(n^3) time, O(1) space
class Solution {
    public int minimumDistance(int[] nums) {
        int n = nums.length;
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[j] != nums[i]) {
                    continue;
                }
                for (int k = j + 1; k < n; k++) {
                    if (nums[k] == nums[i]) {
                        // for i < j < k the distance is 2 * (k - i)
                        best = Math.min(best, 2 * (k - i));
                    }
                }
            }
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}

// Solution 2: Consecutive Occurrences per Value — O(n) time, O(n) space
class Solution2 {
    public int minimumDistance(int[] nums) {
        Map<Integer, List<Integer>> positionsByValue = new HashMap<>();
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < nums.length; i++) {
            List<Integer> positions = positionsByValue.computeIfAbsent(nums[i], v -> new ArrayList<>());
            positions.add(i);
            int size = positions.size();
            if (size >= 3) {
                // best triple ending at i uses the two previous occurrences
                best = Math.min(best, 2 * (i - positions.get(size - 3)));
            }
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}
