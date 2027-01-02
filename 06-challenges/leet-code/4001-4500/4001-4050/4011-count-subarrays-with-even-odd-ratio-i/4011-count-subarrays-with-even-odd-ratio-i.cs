// https://leetcode.com/problems/count-subarrays-with-even-odd-ratio-i/

// Solution: Enumerate Subarrays with Cross-Multiplication — O(n^2) time, O(1) space
public class Solution {
    public int CountRatioSubarrays(int[] nums, int a, int b) {
        int n = nums.Length;
        int count = 0;
        for (int i = 0; i < n; i++) {
            long x = 0; // even elements in nums[i..j]
            long y = 0; // odd elements in nums[i..j]
            for (int j = i; j < n; j++) {
                if (nums[j] % 2 == 0) {
                    x++;
                } else {
                    y++;
                }
                if (y > 0 && b * x <= a * y) {
                    count++;
                }
            }
        }
        return count;
    }
}

// Solution 2: Prefix Sums + Fenwick Tree — O(n log n) time, O(n) space
public class Solution2 {
    public int CountRatioSubarrays(int[] nums, int a, int b) {
        int n = nums.Length;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + (nums[i] % 2 == 0 ? b : -a);
        }
        long[] sorted = (long[]) prefix.Clone();
        Array.Sort(sorted);
        int m = 0;
        for (int i = 0; i <= n; i++) {
            if (i == 0 || sorted[i] != sorted[i - 1]) {
                sorted[m++] = sorted[i];
            }
        }
        int[] tree = new int[m + 1];
        long count = 0;
        for (int j = 0; j <= n; j++) {
            int rank = Array.BinarySearch(sorted, 0, m, prefix[j]) + 1;
            int less = 0; // earlier prefixes strictly smaller than prefix[j]
            for (int k = rank - 1; k > 0; k -= k & -k) {
                less += tree[k];
            }
            count += j - less; // earlier prefixes >= prefix[j]
            for (int k = rank; k <= m; k += k & -k) {
                tree[k]++;
            }
        }
        return (int) count;
    }
}
