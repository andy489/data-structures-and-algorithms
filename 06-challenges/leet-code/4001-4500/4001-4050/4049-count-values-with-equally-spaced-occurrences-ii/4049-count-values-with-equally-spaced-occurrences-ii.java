// https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/

// Solution: Group Indices by Value, Check Constant Gap — O(n) time, O(n) space
class Solution {
    public int countSpecialIntegers(int[] nums) {
        Map<Integer, List<Integer>> indicesByValue = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            indicesByValue.computeIfAbsent(nums[i], key -> new ArrayList<>()).add(i);
        }
        int count = 0;
        for (List<Integer> indices : indicesByValue.values()) {
            if (indices.size() < 3) {
                continue;
            }
            int gap = indices.get(1) - indices.get(0);
            boolean equallySpaced = true;
            for (int j = 2; j < indices.size(); j++) {
                if (indices.get(j) - indices.get(j - 1) != gap) {
                    equallySpaced = false;
                    break;
                }
            }
            if (equallySpaced) {
                count++;
            }
        }
        return count;
    }
}
