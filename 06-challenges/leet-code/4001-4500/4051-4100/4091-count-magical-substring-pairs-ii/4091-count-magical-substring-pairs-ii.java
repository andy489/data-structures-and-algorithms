// https://leetcode.com/problems/count-magical-substring-pairs-ii/

// Solution: Move-to-Front Order of Last/First Occurrences — O(26 * n) time, O(26 * n) space
class Solution {
    public long countMagicalPairs(String s) {
        int n = s.length();

        // rightCountByDistinct[p * 27 + d] = number of ends k >= p with distinct(s[p..k]) == d
        int[] rightCountByDistinct = new int[(n + 1) * 27];
        int[] order = new int[26];
        int[] pos = new int[26];
        int size = 0;

        // order = letters of the suffix s[p..], sorted by first occurrence ascending
        for (int p = n - 1; p >= 1; p--) {
            size = moveToFront(order, size, s.charAt(p) - 'a');
            pos[s.charAt(p) - 'a'] = p;
            int base = p * 27;
            for (int d = 1; d <= size; d++) {
                int next = d < size ? pos[order[d]] : n;
                rightCountByDistinct[base + d] = next - pos[order[d - 1]];
            }
        }

        long result = 0;
        size = 0;
        // order = letters of the prefix s[0..j], sorted by last occurrence descending
        for (int j = 0; j < n - 1; j++) {
            size = moveToFront(order, size, s.charAt(j) - 'a');
            pos[s.charAt(j) - 'a'] = j;
            int base = (j + 1) * 27;
            for (int d = 1; d <= size; d++) {
                int next = d < size ? pos[order[d]] : -1;
                result += (long) (pos[order[d - 1]] - next) * rightCountByDistinct[base + d];
            }
        }
        return result;
    }

    // moves letter c to the front of order[0..size) (inserting it if absent); returns the new size
    private int moveToFront(int[] order, int size, int c) {
        int idx = 0;
        while (idx < size && order[idx] != c) {
            idx++;
        }
        if (idx == size) {
            size++;
        }
        for (int t = idx; t > 0; t--) {
            order[t] = order[t - 1];
        }
        order[0] = c;
        return size;
    }
}
