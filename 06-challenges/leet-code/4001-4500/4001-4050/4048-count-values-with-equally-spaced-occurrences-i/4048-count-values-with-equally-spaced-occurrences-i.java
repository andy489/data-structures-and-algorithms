// https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/

// Solution: Group Indices by Value — O(n) time, O(n) space
class Solution {
    public int countSpecialIntegers(int[] nums) {
        Map<Integer, List<Integer>> indicesByValue = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            indicesByValue.computeIfAbsent(nums[i], key -> new ArrayList<>()).add(i);
        }
        int count = 0;
        for (List<Integer> indices : indicesByValue.values()) {
            if (indices.size() == 3 && indices.get(1) - indices.get(0) == indices.get(2) - indices.get(1)) {
                count++;
            }
        }
        return count;
    }
}
