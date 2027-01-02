// https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/

// Solution: Digit DP over Column Addition — O(log n) time, O(1) space
public class Solution {
    public long CountNoZeroPairs(long n) {
        // dp[carry * 4 + aEnded * 2 + bEnded] = number of ways for the columns processed so far
        long[] dp = new long[8];
        dp[0] = 1;
        bool first = true;
        while (n > 0) {
            int d = (int) (n % 10);
            n /= 10;
            long[] next = new long[8];
            for (int state = 0; state < 8; state++) {
                if (dp[state] == 0) {
                    continue;
                }
                int carry = state / 4;
                int aEnded = (state / 2) % 2;
                int bEnded = state % 2;
                for (int newA = aEnded; newA <= 1; newA++) {
                    if (first && newA == 1) {
                        continue; // a has at least one digit
                    }
                    for (int newB = bEnded; newB <= 1; newB++) {
                        if (first && newB == 1) {
                            continue; // b has at least one digit
                        }
                        int aLo = newA == 1 ? 0 : 1;
                        int aHi = newA == 1 ? 0 : 9;
                        int bLo = newB == 1 ? 0 : 1;
                        int bHi = newB == 1 ? 0 : 9;
                        for (int da = aLo; da <= aHi; da++) {
                            for (int db = bLo; db <= bHi; db++) {
                                int sum = da + db + carry;
                                if (sum % 10 == d) {
                                    next[(sum / 10) * 4 + newA * 2 + newB] += dp[state];
                                }
                            }
                        }
                    }
                }
            }
            dp = next;
            first = false;
        }
        long result = 0;
        for (int state = 0; state < 4; state++) {
            result += dp[state]; // carry must be 0 after the last column
        }
        return result;
    }
}
