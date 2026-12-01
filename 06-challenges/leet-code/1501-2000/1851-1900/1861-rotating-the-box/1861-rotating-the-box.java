// https://leetcode.com/problems/rotating-the-box/

// Solution: Gravity Simulation + 90° CW Rotation — O(m·n) time, O(m·n) space
class Solution {
    public char[][] rotateTheBox(char[][] box) {
        int m = box.length, n = box[0].length;
        for (int i = 0; i < m; i++) {
            int emptySlot = n - 1;
            for (int j = n - 1; j >= 0; j--) {
                if (box[i][j] == '*') {
                    emptySlot = j - 1;
                } else if (box[i][j] == '#') {
                    box[i][j] = '.';
                    box[i][emptySlot] = '#';
                    emptySlot--;
                }
            }
        }
        char[][] rotated = new char[n][m];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                rotated[j][m - 1 - i] = box[i][j];
            }
        }
        return rotated;
    }
}
