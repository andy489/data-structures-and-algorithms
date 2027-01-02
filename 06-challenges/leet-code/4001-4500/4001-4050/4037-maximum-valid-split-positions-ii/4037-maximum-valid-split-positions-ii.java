// https://leetcode.com/problems/maximum-valid-split-positions-ii/

// Solution: Try Every Removal, Count Splits via GCD Groups — O(n log² V) time, O(n) space
class Solution {
    public int maxValidSplits(int[] nums) {
        int n = nums.length;
        int[] prefix = new int[n + 1];
        int[] suffix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = gcd(prefix[i], nums[i]);
        }
        for (int i = n - 1; i >= 0; i--) {
            suffix[i] = gcd(suffix[i + 1], nums[i]);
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
        int[] leftCounts = countLeft(nums, false);
        int[] rightCounts = countLeft(reversed, true);
        for (int k = 0; k < n; k++) {
            best = Math.max(best, leftCounts[k] + rightCounts[n - 1 - k]);
        }
        return best;
    }

    // counts[k] = number of valid gaps s in [1, k] (or [1, k - 1]) after removing a[k]
    private int[] countLeft(int[] a, boolean skipAdjacent) {
        int n = a.length;
        int[] prefix = new int[n + 1];
        int[] suffix = new int[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = gcd(prefix[i], a[i]);
        }
        for (int i = n - 1; i >= 0; i--) {
            suffix[i] = gcd(suffix[i + 1], a[i]);
        }

        HashMap<Integer, Integer> firstPrefixIdx = new HashMap<>();
        HashMap<Integer, Integer> lastPrefixIdx = new HashMap<>();
        for (int s = 1; s <= n; s++) {
            firstPrefixIdx.putIfAbsent(prefix[s], s);
            lastPrefixIdx.put(prefix[s], s);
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
                    int g = gcd(groupGcd[j], x);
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
                int l = Math.max(groupLo[j], 1);
                int r = Math.min(groupHi[j], top);
                if (l > r) {
                    continue;
                }
                int need = gcd(groupGcd[j], rightOfGap);
                Integer first = firstPrefixIdx.get(need);
                if (first != null) {
                    int from = Math.max(l, first);
                    int to = Math.min(r, lastPrefixIdx.get(need));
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

    private int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
