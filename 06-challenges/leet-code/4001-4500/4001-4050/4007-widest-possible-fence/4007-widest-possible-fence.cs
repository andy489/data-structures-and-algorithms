// https://leetcode.com/problems/widest-possible-fence/

// Solution: Pair Sums over Distinct Values — O(d^2) time, O(d^2) space
public class Solution {
    public int MaximumWidth(int[] planks) {
        Dictionary<long, int> countByValue = new Dictionary<long, int>();
        foreach (int plank in planks) {
            if (countByValue.ContainsKey(plank)) {
                countByValue[plank]++;
            } else {
                countByValue[plank] = 1;
            }
        }
        int d = countByValue.Count;
        long[] vals = new long[d];
        int[] cnts = new int[d];
        int idx = 0;
        int answer = 1;
        foreach (KeyValuePair<long, int> entry in countByValue) {
            vals[idx] = entry.Key;
            cnts[idx] = entry.Value;
            answer = Math.Max(answer, entry.Value);
            idx++;
        }

        Dictionary<long, int> pairsBySum = new Dictionary<long, int>();
        for (int i = 0; i < d; i++) {
            for (int j = i; j < d; j++) {
                int pairs = (i == j) ? cnts[i] / 2 : Math.Min(cnts[i], cnts[j]);
                if (pairs > 0) {
                    long sum = vals[i] + vals[j];
                    if (pairsBySum.ContainsKey(sum)) {
                        pairsBySum[sum] += pairs;
                    } else {
                        pairsBySum[sum] = pairs;
                    }
                }
            }
        }

        foreach (KeyValuePair<long, int> entry in pairsBySum) {
            int width = entry.Value;
            if (countByValue.ContainsKey(entry.Key)) {
                width += countByValue[entry.Key];
            }
            answer = Math.Max(answer, width);
        }
        return answer;
    }
}
