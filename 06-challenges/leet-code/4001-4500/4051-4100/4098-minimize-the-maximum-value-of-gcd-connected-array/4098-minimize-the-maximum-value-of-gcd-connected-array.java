// https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/

// Solution: Smallest Prime Factor and Parity Greedy — O(sqrt(value)) time, O(1) space
class Solution {
    public long minimumMaxValue(int n, int index, int value) {
        if (value == 1) {
            return -1;
        }

        int p = value;
        for (int d = 2; (long) d * d <= value; d++) {
            if (value % d == 0) {
                p = d;
                break;
            }
        }

        // the left side can hold at most (value - p) / 2 elements
        if ((value - p) / 2 < index) {
            return -1;
        }

        int steps = n - 1 - index;
        if (steps == 0) {
            return value;
        }
        if (value % 2 == 0) {
            return value + 2L * steps;
        }
        return (long) value + p + 2L * (steps - 1);
    }
}
