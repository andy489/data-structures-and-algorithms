// https://leetcode.com/problems/steps-to-make-array-non-decreasing/

// Solution: Monotonic Stack with Removal Time — O(n) time, O(n) space
public class Solution {
    public int TotalSteps(int[] nums) {
        int n = nums.Length;
        int[] stackValue = new int[n];
        int[] stackSteps = new int[n];
        int top = 0; // number of elements currently on the stack
        int answer = 0;
        for (int i = 0; i < n; i++) {
            int cur = 0;
            while (top > 0 && stackValue[top - 1] <= nums[i]) {
                top--;
                cur = Math.Max(cur, stackSteps[top]);
            }
            int steps = top == 0 ? 0 : cur + 1;
            stackValue[top] = nums[i];
            stackSteps[top] = steps;
            top++;
            answer = Math.Max(answer, steps);
        }
        return answer;
    }
}
