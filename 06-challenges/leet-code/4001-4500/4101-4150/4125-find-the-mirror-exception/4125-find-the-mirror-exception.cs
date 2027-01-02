// https://leetcode.com/problems/find-the-mirror-exception/

// Solution: Hash Set Lookup of the Reversed Value — O(n · d) time, O(n) space
public class Solution {
    public int FindMirrorException(int[] nums) {
        HashSet<int> present = new HashSet<int>(nums);
        foreach (int x in nums) {
            int rev = 0;
            int t = x;
            while (t > 0) {
                rev = rev * 10 + t % 10;
                t /= 10;
            }
            if (!present.Contains(rev)) {
                return x;
            }
        }
        return -1;
    }
}
