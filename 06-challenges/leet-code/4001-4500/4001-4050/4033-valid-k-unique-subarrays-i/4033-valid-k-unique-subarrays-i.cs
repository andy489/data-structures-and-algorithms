// https://leetcode.com/problems/valid-k-unique-subarrays-i/

// Solution: Xor Parity Hash + Offline Fenwick Distinct Count — O((n + q) log n) time, O(n + q) space
public class Solution {
    public bool[] ValidSubarrays(int[] nums, int k, int[][] queries) {
        int n = nums.Length;
        int q = queries.Length;

        // random 64-bit hash per value; the xor prefix hash equals at both ends iff every value occurs an even number of times
        int maxVal = 0;
        foreach (int x in nums) {
            maxVal = Math.Max(maxVal, x);
        }
        Random rnd = new Random();
        long[] hashByVal = new long[maxVal + 1];
        for (int v = 0; v <= maxVal; v++) {
            hashByVal[v] = rnd.NextInt64();
        }
        long[] parityHash = new long[n + 1];
        for (int i = 0; i < n; i++) {
            parityHash[i + 1] = parityHash[i] ^ hashByVal[nums[i]];
        }

        // group queries by right end (linked lists in head / next arrays)
        int[] head = new int[n];
        Array.Fill(head, -1);
        int[] next = new int[q];
        for (int qi = 0; qi < q; qi++) {
            int r = queries[qi][1];
            next[qi] = head[r];
            head[r] = qi;
        }

        // Fenwick tree holding a 1 at the last occurrence of every value seen so far
        int[] tree = new int[n + 1];
        int[] lastIndex = new int[maxVal + 1];
        Array.Fill(lastIndex, -1);
        bool[] ans = new bool[q];
        for (int r = 0; r < n; r++) {
            int x = nums[r];
            if (lastIndex[x] >= 0) {
                for (int pos = lastIndex[x] + 1; pos <= n; pos += pos & -pos) {
                    tree[pos]--;
                }
            }
            for (int pos = r + 1; pos <= n; pos += pos & -pos) {
                tree[pos]++;
            }
            lastIndex[x] = r;
            for (int qi = head[r]; qi != -1; qi = next[qi]) {
                int l = queries[qi][0];
                if (parityHash[r + 1] != parityHash[l]) {
                    continue;
                }
                int distinct = 0; // sum over indices [l, r] = prefix(r + 1) - prefix(l)
                for (int pos = r + 1; pos > 0; pos -= pos & -pos) {
                    distinct += tree[pos];
                }
                for (int pos = l; pos > 0; pos -= pos & -pos) {
                    distinct -= tree[pos];
                }
                ans[qi] = distinct == k;
            }
        }
        return ans;
    }
}
