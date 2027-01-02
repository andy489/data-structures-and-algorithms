// https://leetcode.com/problems/time-needed-to-receive-candy/

// Solution: Bag-by-Bag Simulation — O(numChildren) time, O(1) space
public class Solution {
    public int CandyDistribution(int numAdults, int numChildren) {
        int adults = numAdults;
        int children = numChildren + 1; // Bob is the last child
        int time = 0;
        while (true) {
            // unused adult candies (if fewer than 4 adults remain) go to the children
            int cap = 8 + Math.Max(0, 4 - adults);
            if (children <= cap) {
                return time;
            }
            children -= cap;
            adults -= Math.Min(adults, 4);
            time += 5;
        }
    }
}
