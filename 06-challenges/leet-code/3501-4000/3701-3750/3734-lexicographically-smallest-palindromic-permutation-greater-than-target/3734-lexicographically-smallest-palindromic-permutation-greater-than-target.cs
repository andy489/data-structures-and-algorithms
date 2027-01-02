// https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/

// Solution: Longest Matching Prefix of the First Half — O(n^2) time, O(n) space
public class Solution {
    private int[] half = new int[26];
    private string target;

    // letters left in the half after using target[0..prefixLen), or null if it does not fit
    private int[] Fit(int prefixLen) {
        int[] rest = (int[]) half.Clone();
        for (int k = 0; k < prefixLen; k++) {
            int c = target[k] - 'a';
            if (rest[c] == 0) {
                return null;
            }
            rest[c]--;
        }
        return rest;
    }

    private string Build(string first, string middle) {
        char[] reversed = first.ToCharArray();
        Array.Reverse(reversed);
        return first + middle + new string(reversed);
    }

    public string LexPalindromicPermutation(string s, string target) {
        this.target = target;
        int n = s.Length;
        int halfLen = n / 2;
        int[] count = new int[26];
        for (int i = 0; i < n; i++) {
            count[s[i] - 'a']++;
        }

        int oddLetters = 0;
        string middle = "";
        for (int c = 0; c < 26; c++) {
            if (count[c] % 2 == 1) {
                oddLetters++;
                middle = ((char) ('a' + c)).ToString();
            }
            half[c] = count[c] / 2;
        }
        if (oddLetters > 1) {
            return "";
        }

        // the whole first half equals target's first half: the palindrome is fixed
        if (Fit(halfLen) != null) {
            string candidate = Build(target.Substring(0, halfLen), middle);
            if (string.CompareOrdinal(candidate, target) > 0) {
                return candidate;
            }
        }

        // otherwise mismatch (with a bigger letter) at position i, as late as possible
        for (int i = halfLen - 1; i >= 0; i--) {
            int[] rest = Fit(i);
            if (rest == null) {
                continue;
            }
            for (int c = target[i] - 'a' + 1; c < 26; c++) {
                if (rest[c] > 0) {
                    rest[c]--;
                    StringBuilder first = new StringBuilder(target.Substring(0, i));
                    first.Append((char) ('a' + c));
                    for (int letter = 0; letter < 26; letter++) {
                        first.Append((char) ('a' + letter), rest[letter]);
                    }
                    return Build(first.ToString(), middle);
                }
            }
        }
        return "";
    }
}
