// https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/

// Solution: Binary Representation (Greedy) — O(n log A) time, O(1) extra space
public class Solution {
    public string[] LargestString(int[] nums) {
        string[] ans = new string[nums.Length];
        for (int i = 0; i < nums.Length; i++) {
            int x = nums[i];
            // letter 'a' + b is worth 2^b copies of 'a'; 'z' (b = 25) cannot be merged further, so it may repeat
            StringBuilder sb = new StringBuilder();
            for (int j = 0; j < (x >> 25); j++) {
                sb.Append('z');
            }
            for (int b = 24; b >= 0; b--) {
                if (((x >> b) & 1) == 1) {
                    sb.Append((char) ('a' + b));
                }
            }
            ans[i] = sb.ToString();
        }
        return ans;
    }
}
