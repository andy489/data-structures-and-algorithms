# https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/

class Solution:
    def lexPalindromicPermutation(self, s: str, target: str) -> str:
        n = len(s)
        half_len = n // 2
        count = [0] * 26
        for ch in s:
            count[ord(ch) - 97] += 1

        odd_letters = [c for c in range(26) if count[c] % 2 == 1]
        if len(odd_letters) > 1:
            return ""
        middle = chr(97 + odd_letters[0]) if odd_letters else ""
        half = [c // 2 for c in count]

        def fit(prefix_len):
            # letters left in the half after using target[0..prefix_len), or None if it does not fit
            rest = half[:]
            for k in range(prefix_len):
                c = ord(target[k]) - 97
                if rest[c] == 0:
                    return None
                rest[c] -= 1
            return rest

        # the whole first half equals target's first half: the palindrome is fixed
        if fit(half_len) is not None:
            first = target[:half_len]
            candidate = first + middle + first[::-1]
            if candidate > target:
                return candidate

        # otherwise mismatch (with a bigger letter) at position i, as late as possible
        for i in range(half_len - 1, -1, -1):
            rest = fit(i)
            if rest is None:
                continue
            for c in range(ord(target[i]) - 97 + 1, 26):
                if rest[c] > 0:
                    rest[c] -= 1
                    first = target[:i] + chr(97 + c)
                    for letter in range(26):
                        first += chr(97 + letter) * rest[letter]
                    return first + middle + first[::-1]
        return ""
