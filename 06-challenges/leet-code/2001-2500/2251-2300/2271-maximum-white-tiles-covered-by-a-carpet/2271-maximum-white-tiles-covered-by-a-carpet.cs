// https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/

// Solution: Sort + Sliding Window over Tiles — O(n log n) time, O(1) extra space
public class Solution {
    public int MaximumWhiteTiles(int[][] tiles, int carpetLen) {
        Array.Sort(tiles, (a, b) => a[0].CompareTo(b[0]));
        int n = tiles.Length;
        long best = 0;
        long covered = 0;
        int j = 0;
        for (int i = 0; i < n; i++) {
            if (j < i) {
                j = i;
                covered = 0;
            }
            long end = (long) tiles[i][0] + carpetLen - 1;
            while (j < n && tiles[j][1] <= end) {
                covered += tiles[j][1] - tiles[j][0] + 1;
                j++;
            }
            long partial = 0;
            if (j < n) {
                partial = Math.Max(0L, end - tiles[j][0] + 1);
            }
            best = Math.Max(best, covered + partial);
            if (j > i) {
                covered -= tiles[i][1] - tiles[i][0] + 1;
            }
        }
        return (int) best;
    }
}
