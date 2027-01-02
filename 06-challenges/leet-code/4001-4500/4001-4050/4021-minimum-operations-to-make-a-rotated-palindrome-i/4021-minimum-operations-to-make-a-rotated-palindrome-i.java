// https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/

// Solution: Try Every Rotation — O(n^2) time, O(1) space
class Solution {
    public int minOperations(String s) {
        int n = s.length();
        int best = Integer.MAX_VALUE;
        for (int rotations = 0; rotations < n; rotations++) {
            // the rotated string t has t[i] = s[(rotations + i) % n]
            int cost = rotations;
            for (int i = 0; i < n / 2; i++) {
                int a = s.charAt((rotations + i) % n) - 'a';
                int b = s.charAt((rotations + n - 1 - i) % n) - 'a';
                int diff = Math.abs(a - b);
                cost += Math.min(diff, 26 - diff); // cheapest way to make the pair equal by incrementing cyclically
            }
            best = Math.min(best, cost);
        }
        return best;
    }
}
