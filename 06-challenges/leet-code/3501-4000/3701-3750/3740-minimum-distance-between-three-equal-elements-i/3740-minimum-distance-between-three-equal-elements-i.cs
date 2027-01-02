// https://leetcode.com/problems/minimum-distance-between-three-equal-elements-i/

// Solution: Brute Force over Triples — O(n^3) time, O(1) space
public class Solution {
    public int MinimumDistance(int[] nums) {
        int n = nums.Length;
        int best = int.MaxValue;
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (nums[j] != nums[i]) {
                    continue;
                }
                for (int k = j + 1; k < n; k++) {
                    if (nums[k] == nums[i]) {
                        // for i < j < k the distance is 2 * (k - i)
                        best = Math.Min(best, 2 * (k - i));
                    }
                }
            }
        }
        return best == int.MaxValue ? -1 : best;
    }
}

// Solution 2: Consecutive Occurrences per Value — O(n) time, O(n) space
public class Solution2 {
    public int MinimumDistance(int[] nums) {
        Dictionary<int, List<int>> positionsByValue = new Dictionary<int, List<int>>();
        int best = int.MaxValue;
        for (int i = 0; i < nums.Length; i++) {
            if (!positionsByValue.ContainsKey(nums[i])) {
                positionsByValue[nums[i]] = new List<int>();
            }
            List<int> positions = positionsByValue[nums[i]];
            positions.Add(i);
            int size = positions.Count;
            if (size >= 3) {
                // best triple ending at i uses the two previous occurrences
                best = Math.Min(best, 2 * (i - positions[size - 3]));
            }
        }
        return best == int.MaxValue ? -1 : best;
    }
}
