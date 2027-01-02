// https://leetcode.com/problems/three-fibonacci-sum/

// Solution: Enumerate Consecutive Triples — O(log n) time, O(1) space
class Solution {
    public boolean threeFibonacciSum(int n) {
        long a = 0;
        long b = 1;
        while (2 * (a + b) <= n) {
            if (2 * (a + b) == n) {
                return true;
            }
            long next = a + b;
            a = b;
            b = next;
        }
        return false;
    }
}
