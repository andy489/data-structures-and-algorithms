# https://leetcode.com/problems/count-no-zero-pairs-that-sum-to-n/

class Solution:
    def countNoZeroPairs(self, n: int) -> int:
        # dp[carry * 4 + a_ended * 2 + b_ended] = number of ways for the columns processed so far
        dp = [0] * 8
        dp[0] = 1
        first = True
        while n > 0:
            d = n % 10
            n //= 10
            nxt = [0] * 8
            for state in range(8):
                if dp[state] == 0:
                    continue
                carry = state // 4
                a_ended = (state // 2) % 2
                b_ended = state % 2
                for new_a in range(a_ended, 2):
                    if first and new_a == 1:
                        continue  # a has at least one digit
                    for new_b in range(b_ended, 2):
                        if first and new_b == 1:
                            continue  # b has at least one digit
                        a_digits = [0] if new_a == 1 else range(1, 10)
                        b_digits = [0] if new_b == 1 else range(1, 10)
                        for da in a_digits:
                            for db in b_digits:
                                total = da + db + carry
                                if total % 10 == d:
                                    nxt[(total // 10) * 4 + new_a * 2 + new_b] += dp[state]
            dp = nxt
            first = False
        return sum(dp[:4])  # carry must be 0 after the last column
