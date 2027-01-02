// https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/

// Solution: Longest Matching Prefix of the First Half — O(n^2) time, O(n) space
class Solution {
    private int[] half = new int[26];
    private String target;

    // letters left in the half after using target[0..prefixLen), or null if it does not fit
    private int[] fit(int prefixLen) {
        int[] rest = half.clone();
        for (int k = 0; k < prefixLen; k++) {
            int c = target.charAt(k) - 'a';
            if (rest[c] == 0) {
                return null;
            }
            rest[c]--;
        }
        return rest;
    }

    private String build(String first, String middle) {
        return first + middle + new StringBuilder(first).reverse().toString();
    }

    public String lexPalindromicPermutation(String s, String target) {
        this.target = target;
        int n = s.length();
        int halfLen = n / 2;
        int[] count = new int[26];
        for (int i = 0; i < n; i++) {
            count[s.charAt(i) - 'a']++;
        }

        int oddLetters = 0;
        String middle = "";
        for (int c = 0; c < 26; c++) {
            if (count[c] % 2 == 1) {
                oddLetters++;
                middle = String.valueOf((char) ('a' + c));
            }
            half[c] = count[c] / 2;
        }
        if (oddLetters > 1) {
            return "";
        }

        // the whole first half equals target's first half: the palindrome is fixed
        if (fit(halfLen) != null) {
            String candidate = build(target.substring(0, halfLen), middle);
            if (candidate.compareTo(target) > 0) {
                return candidate;
            }
        }

        // otherwise mismatch (with a bigger letter) at position i, as late as possible
        for (int i = halfLen - 1; i >= 0; i--) {
            int[] rest = fit(i);
            if (rest == null) {
                continue;
            }
            for (int c = target.charAt(i) - 'a' + 1; c < 26; c++) {
                if (rest[c] > 0) {
                    rest[c]--;
                    StringBuilder first = new StringBuilder(target.substring(0, i));
                    first.append((char) ('a' + c));
                    for (int letter = 0; letter < 26; letter++) {
                        for (int k = 0; k < rest[letter]; k++) {
                            first.append((char) ('a' + letter));
                        }
                    }
                    return build(first.toString(), middle);
                }
            }
        }
        return "";
    }
}
