// https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/

// Solution: Math (Triangular Number) — O(sqrt(n)) time, O(1) space
class Solution {
    public int twoEggDrop(int n) {
        // With k moves, dropping egg1 from floors k, k+(k-1), k+(k-1)+(k-2), ...
        // covers k*(k+1)/2 floors in the worst case.
        // Find minimum k such that k*(k+1)/2 >= n.
        int k = 1;
        while (k * (k + 1) / 2 < n) {
            k++;
        }
        return k;
    }
}
