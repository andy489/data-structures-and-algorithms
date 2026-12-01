// https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/

// Solution: Two Pointers on Encoded Arrays — O(n + m) time, O(n + m) space
class Solution {
    public List<List<Integer>> findRLEArray(int[][] encoded1, int[][] encoded2) {
        List<List<Integer>> result = new ArrayList<>();
        int i = 0, j = 0;
        int rem1 = 0, rem2 = 0;

        while (i < encoded1.length && j < encoded2.length) {
            if (rem1 == 0) {
                rem1 = encoded1[i][1];
            }
            if (rem2 == 0) {
                rem2 = encoded2[j][1];
            }
            int prod = encoded1[i][0] * encoded2[j][0];
            int take = Math.min(rem1, rem2);

            if (!result.isEmpty() && result.get(result.size() - 1).get(0) == prod) {
                result.get(result.size() - 1).set(1, result.get(result.size() - 1).get(1) + take);
            } else {
                result.add(new ArrayList<>(Arrays.asList(prod, take)));
            }

            rem1 -= take;
            rem2 -= take;
            if (rem1 == 0) {
                i++;
            }
            if (rem2 == 0) {
                j++;
            }
        }
        return result;
    }
}
