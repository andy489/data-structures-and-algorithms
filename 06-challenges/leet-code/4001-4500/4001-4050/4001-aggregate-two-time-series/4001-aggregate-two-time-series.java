// https://leetcode.com/problems/aggregate-two-time-series/

// Solution: Two-Pointer Merge — O(n + m) time, O(1) extra space
class Solution {
    public List<List<Integer>> aggregateTimeSeries(int[][] series1, int[][] series2) {
        int n = series1.length;
        int m = series2.length;

        List<List<Integer>> result = new ArrayList<>();

        int i = 0;
        int j = 0;
        while (i < n || j < m) {
            int t1 = i < n ? series1[i][0] : Integer.MAX_VALUE;
            int t2 = j < m ? series2[j][0] : Integer.MAX_VALUE;
            int t = Math.min(t1, t2);

            // the first entry with timestamp >= t supplies the value at t (0 if exhausted)
            int v1 = i < n ? series1[i][1] : 0;
            int v2 = j < m ? series2[j][1] : 0;
            result.add(Arrays.asList(t, v1 + v2));

            if (t1 == t) {
                i++;
            }
            if (t2 == t) {
                j++;
            }
        }

        return result;
    }
}
