// https://leetcode.com/problems/remove-zeros-in-decimal-representation/

// Solution: Digit Extraction — O(log n) time, O(1) space
public class Solution {
    public long RemoveZeros(long n) {
        long result = 0;
        long place = 1;
        while (n > 0) {
            long digit = n % 10;
            if (digit != 0) {
                result += digit * place;
                place *= 10;
            }
            n /= 10;
        }
        return result;
    }
}
