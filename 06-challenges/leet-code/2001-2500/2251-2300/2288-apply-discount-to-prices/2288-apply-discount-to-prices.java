// https://leetcode.com/problems/apply-discount-to-prices/

// Solution: Split Words + Exact Cent Arithmetic — O(L) time, O(L) space
class Solution {
    public String discountPrices(String sentence, int discount) {
        String[] words = sentence.split(" ");
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
            if (i > 0) {
                result.append(' ');
            }
            boolean isPrice = word.length() > 1 && word.charAt(0) == '$';
            for (int j = 1; isPrice && j < word.length(); j++) {
                if (!Character.isDigit(word.charAt(j))) {
                    isPrice = false;
                }
            }
            if (isPrice) {
                long price = Long.parseLong(word.substring(1));
                long cents = price * (100 - discount);
                long fraction = cents % 100;
                result.append('$').append(cents / 100).append('.');
                if (fraction < 10) {
                    result.append('0');
                }
                result.append(fraction);
            } else {
                result.append(word);
            }
        }
        return result.toString();
    }
}
