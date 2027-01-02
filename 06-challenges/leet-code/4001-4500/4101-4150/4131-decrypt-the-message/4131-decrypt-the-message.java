// https://leetcode.com/problems/decrypt-the-message/

// Solution: Token-by-Token Caesar Shift — O(n) time, O(n) space
class Solution {
    public String decryptMessage(String s) {
        StringBuilder sb = new StringBuilder();
        String[] tokens = s.split(" ");
        for (int t = 0; t < tokens.length; t++) {
            String token = tokens[t];
            int hash = token.indexOf('#');
            int shift = (int) (Long.parseLong(token.substring(hash + 1)) % 26);
            if (t > 0) {
                sb.append(' ');
            }
            for (int i = 0; i < hash; i++) {
                sb.append((char) ('a' + (token.charAt(i) - 'a' - shift + 26) % 26));
            }
        }
        return sb.toString();
    }
}
