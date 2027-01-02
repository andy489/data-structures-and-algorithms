// https://leetcode.com/problems/apply-discount-to-prices/

// Solution: Split Words + Exact Cent Arithmetic — O(L) time, O(L) space
public class Solution {
    public string DiscountPrices(string sentence, int discount) {
        string[] words = sentence.Split(' ');
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < words.Length; i++) {
            string word = words[i];
            if (i > 0) {
                result.Append(' ');
            }
            bool isPrice = word.Length > 1 && word[0] == '$';
            for (int j = 1; isPrice && j < word.Length; j++) {
                if (word[j] < '0' || word[j] > '9') {
                    isPrice = false;
                }
            }
            if (isPrice) {
                long price = long.Parse(word.Substring(1));
                long cents = price * (100 - discount);
                long fraction = cents % 100;
                result.Append('$').Append(cents / 100).Append('.');
                if (fraction < 10) {
                    result.Append('0');
                }
                result.Append(fraction);
            } else {
                result.Append(word);
            }
        }
        return result.ToString();
    }
}
