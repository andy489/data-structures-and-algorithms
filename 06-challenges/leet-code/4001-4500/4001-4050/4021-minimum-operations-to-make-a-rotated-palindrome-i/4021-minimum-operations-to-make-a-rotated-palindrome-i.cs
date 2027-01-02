// https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/

// Solution: Try Every Rotation — O(n^2) time, O(1) space
public class Solution {
    public int MinOperations(string s) {
        int n = s.Length;
        int best = int.MaxValue;
        for (int rotations = 0; rotations < n; rotations++) {
            // the rotated string t has t[i] = s[(rotations + i) % n]
            int cost = rotations;
            for (int i = 0; i < n / 2; i++) {
                int a = s[(rotations + i) % n] - 'a';
                int b = s[(rotations + n - 1 - i) % n] - 'a';
                int diff = Math.Abs(a - b);
                cost += Math.Min(diff, 26 - diff); // cheapest way to make the pair equal by incrementing cyclically
            }
            best = Math.Min(best, cost);
        }
        return best;
    }
}
