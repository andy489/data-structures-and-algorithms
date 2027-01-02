// https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/

// Solution: Group Indices by Value — O(n) time, O(n) space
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
            if (indices.Count == 3 && indices[1] - indices[0] == indices[2] - indices[1]) {
                count++;
            }
        }
        return count;
    }
}
