// https://leetcode.com/problems/count-robot-groups/

// Solution: Right-to-Left Scan with Final Leader Speed — O(n) time, O(1) space
public class Solution {
    public int CountGroups(int[] position, int[] speed, int distance) {
        int n = position.Length;
        int groups = 1;
        int leaderSpeed = speed[n - 1]; // speed of the final rightmost robot of the group on the right
        for (int i = n - 2; i >= 0; i--) {
            bool closeAtStart = position[i + 1] - position[i] <= distance;
            bool catchesUp = speed[i] > leaderSpeed;
            if (!closeAtStart && !catchesUp) {
                groups++; // robot i never merges with the group on its right: it leads a new group
                leaderSpeed = speed[i];
            }
        }
        return groups;
    }
}
