// https://leetcode.com/problems/widest-possible-fence/

// Solution: Pair Sums over Distinct Values — O(d^2) time, O(d^2) space
class Solution {
    public int maximumWidth(int[] planks) {
        Map<Long, Integer> countByValue = new HashMap<>();
        for (int plank : planks) {
            countByValue.merge((long) plank, 1, Integer::sum);
        }
        int d = countByValue.size();
        long[] vals = new long[d];
        int[] cnts = new int[d];
        int idx = 0;
        int answer = 1;
        for (Map.Entry<Long, Integer> entry : countByValue.entrySet()) {
            vals[idx] = entry.getKey();
            cnts[idx] = entry.getValue();
            answer = Math.max(answer, entry.getValue());
            idx++;
        }

        Map<Long, Integer> pairsBySum = new HashMap<>();
        for (int i = 0; i < d; i++) {
            for (int j = i; j < d; j++) {
                int pairs = (i == j) ? cnts[i] / 2 : Math.min(cnts[i], cnts[j]);
                if (pairs > 0) {
                    pairsBySum.merge(vals[i] + vals[j], pairs, Integer::sum);
                }
            }
        }

        for (Map.Entry<Long, Integer> entry : pairsBySum.entrySet()) {
            int width = entry.getValue() + countByValue.getOrDefault(entry.getKey(), 0);
            answer = Math.max(answer, width);
        }
        return answer;
    }
}
