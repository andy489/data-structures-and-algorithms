// https://leetcode.com/problems/assign-umbrella-on-rainy-days/

// Solution: Direct Simulation — O(n) time, O(1) extra space
public class Solution {
    public string[] AssignUmbrella(int[] rain) {
        int n = rain.Length;
        string[] answer = new string[n];
        int aliceCount = 0;
        int bobCount = 0;
        for (int i = 0; i < n; i++) {
            if (rain[i] == 0) {
                answer[i] = "None";
                continue;
            }
            bool aliceNeeds = i + 1 < n && rain[i + 1] == 1;
            if (!aliceNeeds) {
                answer[i] = "Bob";
                bobCount++;
            } else if (aliceCount <= bobCount) {
                answer[i] = "Alice";
                aliceCount++;
            } else {
                answer[i] = "Bob";
                bobCount++;
            }
        }
        return answer;
    }
}
