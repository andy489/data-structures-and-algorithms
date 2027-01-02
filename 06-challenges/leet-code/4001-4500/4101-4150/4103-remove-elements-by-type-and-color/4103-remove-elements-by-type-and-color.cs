// https://leetcode.com/problems/remove-elements-by-type-and-color/

// Solution: Stack of Runs (Greedy Cancellation) — O(n) time, O(n) space
public class Solution {
    public bool CanRemoveAll(int[] types, int[] colors, int[] groupSize) {
        int n = types.Length;
        int[] runType = new int[n];
        int[] runColor = new int[n];
        int[] runCount = new int[n];
        int top = 0; // number of runs currently on the stack
        for (int i = 0; i < n; i++) {
            int t = types[i];
            int c = colors[i];
            if (top > 0 && runType[top - 1] == t && runColor[top - 1] == c) {
                runCount[top - 1]++;
            } else {
                runType[top] = t;
                runColor[top] = c;
                runCount[top] = 1;
                top++;
            }
            if (runCount[top - 1] == groupSize[t]) {
                top--; // the run is removable: remove it, neighbours become adjacent
            }
        }
        return top == 0;
    }
}
