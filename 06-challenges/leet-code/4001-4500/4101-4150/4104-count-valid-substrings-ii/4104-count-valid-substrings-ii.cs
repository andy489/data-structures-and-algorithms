// https://leetcode.com/problems/count-valid-substrings-ii/

// Solution: Next-Occurrence Jumps per Start Index — O(n) time, O(n) space
public class Solution {
    public long CountValidSubstrings(string s) {
        int n = s.Length;
        // nextA[i] / nextB[i] / nextC[i] = first index >= i holding 'a' / 'b' / 'c', or n if none
        int[] nextA = new int[n + 2];
        int[] nextB = new int[n + 2];
        int[] nextC = new int[n + 2];
        Array.Fill(nextA, n);
        Array.Fill(nextB, n);
        Array.Fill(nextC, n);
        for (int i = n - 1; i >= 0; i--) {
            nextA[i] = nextA[i + 1];
            nextB[i] = nextB[i + 1];
            nextC[i] = nextC[i + 1];
            char ch = s[i];
            if (ch == 'a') {
                nextA[i] = i;
            } else if (ch == 'b') {
                nextB[i] = i;
            } else {
                nextC[i] = i;
            }
        }
        long ans = 0;
        for (int l = 0; l < n; l++) {
            int a = nextA[l];
            int b = nextB[a + 1];
            int c = nextC[b + 1];
            // s[l..r] is valid exactly for r < c (c == n when "abc" never appears as a subsequence)
            ans += c - l;
        }
        return ans;
    }
}
