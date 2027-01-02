// https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/

// Solution: Union-Find on Values — O(n · α(n)) time, O(n) space
class Solution {
    private int[] parent;

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int minOperations(int[] nums) {
        int n = nums.length;
        Map<Integer, Integer> idByVal = new HashMap<>();
        for (int v : nums) {
            if (!idByVal.containsKey(v)) {
                idByVal.put(v, idByVal.size());
            }
        }
        parent = new int[idByVal.size()];
        for (int i = 0; i < parent.length; i++) {
            parent[i] = i;
        }
        int ops = 0;
        for (int i = 0; i < n / 2; i++) {
            int a = find(idByVal.get(nums[i]));
            int b = find(idByVal.get(nums[n - 1 - i]));
            if (a != b) {
                parent[a] = b;
                ops++;
            }
        }
        return ops;
    }
}
