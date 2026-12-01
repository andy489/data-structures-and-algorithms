// https://leetcode.com/problems/longest-word-with-all-prefixes/

// Solution: Trie — O(n·L) time, O(n·L) space
class Solution {
    private static final int ALPHA = 26;

    private int[][] trie;
    private boolean[] isEnd;
    private int size;

    private void insert(String word) {
        int node = 0;
        for (char ch : word.toCharArray()) {
            int idx = ch - 'a';
            if (trie[node][idx] == 0) {
                trie[node][idx] = ++size;
            }
            node = trie[node][idx];
        }
        isEnd[node] = true;
    }

    private String longestWithAllPrefixes(String word) {
        int node = 0;
        for (int i = 0; i < word.length(); i++) {
            int idx = word.charAt(i) - 'a';
            node = trie[node][idx];
            if (!isEnd[node]) {
                return "";
            }
        }
        return word;
    }

    public String longestWord(String[] words) {
        int totalChars = 0;
        for (String w : words) {
            totalChars += w.length();
        }
        trie = new int[totalChars + 1][ALPHA];
        isEnd = new boolean[totalChars + 1];
        size = 0;

        for (String w : words) {
            insert(w);
        }

        String best = "";
        for (String w : words) {
            String candidate = longestWithAllPrefixes(w);
            if (candidate.length() > best.length() ||
                    (candidate.length() == best.length() && candidate.compareTo(best) < 0)) {
                best = candidate;
            }
        }
        return best;
    }
}
