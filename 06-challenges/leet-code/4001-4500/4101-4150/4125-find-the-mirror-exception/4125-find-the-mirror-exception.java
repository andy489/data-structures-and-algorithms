// https://leetcode.com/problems/find-the-mirror-exception/

// Solution: Hash Set Lookup of the Reversed Value — O(n · d) time, O(n) space
class Solution {
    public int findMirrorException(int[] nums) {
        Set<Integer> present = new HashSet<>();
        for (int x : nums) {
            present.add(x);
        }
        for (int x : nums) {
            int rev = 0;
            int t = x;
            while (t > 0) {
                rev = rev * 10 + t % 10;
                t /= 10;
            }
            if (!present.contains(rev)) {
                return x;
            }
        }
        return -1;
    }
}
