// https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/

// Solution: Group Indices by Value, Check Constant Gap — O(n) time, O(n) space
public class Solution {
    public int CountSpecialIntegers(int[] nums) {
        Dictionary<int, List<int>> indicesByValue = new Dictionary<int, List<int>>();
        for (int i = 0; i < nums.Length; i++) {
            if (!indicesByValue.ContainsKey(nums[i])) {
                indicesByValue[nums[i]] = new List<int>();
            }
            indicesByValue[nums[i]].Add(i);
        }
        int count = 0;
        foreach (List<int> indices in indicesByValue.Values) {
            if (indices.Count < 3) {
                continue;
            }
            int gap = indices[1] - indices[0];
            bool equallySpaced = true;
            for (int j = 2; j < indices.Count; j++) {
                if (indices[j] - indices[j - 1] != gap) {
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
