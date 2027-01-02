// https://leetcode.com/problems/maximum-alternating-subarray-sum-with-one-deletion/

// Solution: Dynamic Programming over Sign and Deletion State — O(n) time, O(1) space
class Solution {
    public long maxAlternatingSum(int[] nums) {
        long neg = Long.MIN_VALUE / 4;

        // states at i-1 (noDel / del, sign + / -) and noDel at i-2
        long noDelPlus = neg;
        long noDelMinus = neg;
        long delPlus = neg;
        long delMinus = neg;
        long prevNoDelPlus = neg;
        long prevNoDelMinus = neg;

        long best = Long.MIN_VALUE;
        for (int num : nums) {
            long x = num;

            long newNoDelPlus = Math.max(x, noDelMinus + x);
            long newNoDelMinus = noDelPlus - x;
            long newDelPlus = Math.max(delMinus, prevNoDelMinus) + x;
            long newDelMinus = Math.max(delPlus, prevNoDelPlus) - x;

            prevNoDelPlus = noDelPlus;
            prevNoDelMinus = noDelMinus;
            noDelPlus = newNoDelPlus;
            noDelMinus = newNoDelMinus;
            delPlus = newDelPlus;
            delMinus = newDelMinus;

            best = Math.max(best, Math.max(Math.max(noDelPlus, noDelMinus), Math.max(delPlus, delMinus)));
        }

        return best;
    }
}
