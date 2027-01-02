// https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/

// Solution: Union-Find on Values — O(n · α(n)) time, O(n) space
public class Solution {
    private int[] parent;

    private int Find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int MinOperations(int[] nums) {
        int n = nums.Length;
        Dictionary<int, int> idByVal = new Dictionary<int, int>();
        foreach (int v in nums) {
            if (!idByVal.ContainsKey(v)) {
                idByVal[v] = idByVal.Count;
            }
        }
        parent = new int[idByVal.Count];
        for (int i = 0; i < parent.Length; i++) {
            parent[i] = i;
        }
        int ops = 0;
        for (int i = 0; i < n / 2; i++) {
            int a = Find(idByVal[nums[i]]);
            int b = Find(idByVal[nums[n - 1 - i]]);
            if (a != b) {
                parent[a] = b;
                ops++;
            }
        }
        return ops;
    }
}
