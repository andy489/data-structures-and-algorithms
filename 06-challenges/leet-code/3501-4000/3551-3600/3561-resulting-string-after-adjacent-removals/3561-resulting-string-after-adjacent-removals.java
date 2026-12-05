// https://leetcode.com/problems/resulting-string-after-adjacent-removals/

// Solution: Stack Simulation — O(n) time, O(n) space
class Solution {
    public String resultingString(String s) {
        char[] stack = new char[s.length()];
        int top = 0;
        for (char c : s.toCharArray()) {
            if (top > 0 && isConsecutive(stack[top - 1], c)) {
                top--;
            } else {
                stack[top++] = c;
            }
        }
        return new String(stack, 0, top);
    }

    private boolean isConsecutive(char a, char b) {
        int diff = Math.abs(a - b);
        return diff == 1 || diff == 25;
    }
}
