// https://leetcode.com/problems/maximum-valid-split-positions-ii/

// Solution: Try Every Removal, Count Splits via GCD Groups — O(n log² V) time, O(n) space
public class Solution {
    public int MaxValidSplits(int[] nums) {
        int n = nums.Length;
        int[] prefix = new int[n + 1];
        int[] suffix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = Gcd(prefix[i], nums[i]);
        }
        for (int i = n - 1; i >= 0; i--) {
            suffix[i] = Gcd(suffix[i + 1], nums[i]);
        }

        // no removal
        int best = 0;
        for (int s = 1; s < n; s++) {
            if (prefix[s] == suffix[s]) {
                best++;
            }
        }

        // removed element on the right side of the gap / on the left side (mirrored)
        int[] reversed = new int[n];
        for (int i = 0; i < n; i++) {
            reversed[i] = nums[n - 1 - i];
        }
        int[] leftCounts = CountLeft(nums, false);
        int[] rightCounts = CountLeft(reversed, true);
        for (int k = 0; k < n; k++) {
            best = Math.Max(best, leftCounts[k] + rightCounts[n - 1 - k]);
        }
        return best;
    }

    // counts[k] = number of valid gaps s in [1, k] (or [1, k - 1]) after removing a[k]
    private int[] CountLeft(int[] a, bool skipAdjacent) {
        int n = a.Length;
        int[] prefix = new int[n + 1];
        int[] suffix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = Gcd(prefix[i], a[i]);
        }
        for (int i = n - 1; i >= 0; i--) {
            suffix[i] = Gcd(suffix[i + 1], a[i]);
        }

        Dictionary<int, int> firstPrefixIdx = new Dictionary<int, int>();
        Dictionary<int, int> lastPrefixIdx = new Dictionary<int, int>();
        for (int s = 1; s <= n; s++) {
            if (!firstPrefixIdx.ContainsKey(prefix[s])) {
                firstPrefixIdx[prefix[s]] = s;
            }
            lastPrefixIdx[prefix[s]] = s;
        }

        int[] counts = new int[n];
        // groups: gcd(a[s..k-1]) == groupGcd[j] for every s in [groupLo[j], groupHi[j]]
        int[] groupGcd = new int[64];
        int[] groupLo = new int[64];
        int[] groupHi = new int[64];
        int groupCount = 0;
        for (int k = 0; k < n; k++) {
            if (k > 0) {
                int x = a[k - 1];
                groupGcd[groupCount] = x;
                groupLo[groupCount] = k - 1;
                groupHi[groupCount] = k - 1;
                groupCount++;
                int write = 0;
                for (int j = 0; j < groupCount; j++) {
                    int g = Gcd(groupGcd[j], x);
                    if (write > 0 && groupGcd[write - 1] == g) {
                        groupHi[write - 1] = groupHi[j];
                    } else {
                        groupGcd[write] = g;
                        groupLo[write] = groupLo[j];
                        groupHi[write] = groupHi[j];
                        write++;
                    }
                }
                groupCount = write;
            }

            int top = (skipAdjacent || k == n - 1) ? k - 1 : k;
            int rightOfGap = suffix[k + 1];
            int total = 0;
            for (int j = 0; j < groupCount; j++) {
                int l = Math.Max(groupLo[j], 1);
                int r = Math.Min(groupHi[j], top);
                if (l > r) {
                    continue;
                }
                int need = Gcd(groupGcd[j], rightOfGap);
                if (firstPrefixIdx.TryGetValue(need, out int first)) {
                    int from = Math.Max(l, first);
                    int to = Math.Min(r, lastPrefixIdx[need]);
                    if (from <= to) {
                        total += to - from + 1;
                    }
                }
            }
            if (top == k && k >= 1 && prefix[k] == rightOfGap) {
                total++;
            }
            counts[k] = total;
        }
        return counts;
    }

    private int Gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
