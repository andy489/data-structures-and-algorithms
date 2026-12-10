// https://leetcode.com/problems/successful-pairs-of-spells-and-potions/

// Solution: Sort Potions + Binary Search — O((n + m) log m) time, O(1) extra space
class Solution {
    public int[] successfulPairs(int[] spells, int[] potions, long success) {
        int n = spells.length;
        int m = potions.length;
        Arrays.sort(potions);

        int[] pairs = new int[n];
        for (int i = 0; i < n; i++) {
            long need = (success + spells[i] - 1) / spells[i];
            int lo = 0;
            int hi = m;
            while (lo < hi) {
                int mid = (lo + hi) >>> 1;
                if (potions[mid] >= need) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }
            pairs[i] = m - lo;
        }
        return pairs;
    }
}

// Solution 2: Sort Both + Two Pointers — O(n log n + m log m) time, O(n) space
class Solution2 {
    public int[] successfulPairs(int[] spells, int[] potions, long success) {
        int n = spells.length;
        int m = potions.length;
        Arrays.sort(potions);

        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) {
            order[i] = i;
        }
        Arrays.sort(order, (a, b) -> spells[a] - spells[b]);

        int[] pairs = new int[n];
        int p = m;
        for (int i : order) {
            while (p > 0 && (long) spells[i] * potions[p - 1] >= success) {
                p--;
            }
            pairs[i] = m - p;
        }
        return pairs;
    }
}
