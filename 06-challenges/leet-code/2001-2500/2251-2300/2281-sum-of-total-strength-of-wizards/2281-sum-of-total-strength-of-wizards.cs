// https://leetcode.com/problems/sum-of-total-strength-of-wizards/

// Solution: Monotonic Stack + Prefix Sums of Prefix Sums — O(n) time, O(n) space
public class Solution {
    public int TotalStrength(int[] strength) {
        const long MOD = 1_000_000_007L;
        int n = strength.Length;
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = (prefix[i] + strength[i]) % MOD;
        }
        long[] prefixOfPrefix = new long[n + 2];
        for (int k = 0; k <= n; k++) {
            prefixOfPrefix[k + 1] = (prefixOfPrefix[k] + prefix[k]) % MOD;
        }
        int[] left = new int[n];
        int[] right = new int[n];
        int[] stack = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) {
            while (top > 0 && strength[stack[top - 1]] >= strength[i]) {
                right[stack[top - 1]] = i; // next smaller or equal
                top--;
            }
            left[i] = top == 0 ? -1 : stack[top - 1]; // previous strictly smaller
            stack[top++] = i;
        }
        while (top > 0) {
            right[stack[top - 1]] = n;
            top--;
        }
        long answer = 0;
        for (int i = 0; i < n; i++) {
            long rightSum = (prefixOfPrefix[right[i] + 1] - prefixOfPrefix[i + 1] + MOD) % MOD;
            long leftSum = (prefixOfPrefix[i + 1] - prefixOfPrefix[left[i] + 1] + MOD) % MOD;
            long total = ((i - left[i]) * rightSum % MOD - (right[i] - i) * leftSum % MOD + MOD) % MOD;
            answer = (answer + strength[i] * total) % MOD;
        }
        return (int)answer;
    }
}
