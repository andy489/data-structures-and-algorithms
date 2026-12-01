// https://leetcode.com/problems/maximum-number-of-removable-characters/

// Solution: Binary Search on k — O((n + m) log r) time, O(r) space
class Solution {
    public int maximumRemovals(String s, String p, int[] removable) {
        int lo = 0, hi = removable.length, ans = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (isSubseq(s, p, removable, mid)) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return ans;
    }

    private boolean isSubseq(String s, String p, int[] removable, int k) {
        boolean[] removed = new boolean[s.length()];
        for (int i = 0; i < k; i++) {
            removed[removable[i]] = true;
        }
        int j = 0;
        for (int i = 0; i < s.length() && j < p.length(); i++) {
            if (!removed[i] && s.charAt(i) == p.charAt(j)) {
                j++;
            }
        }
        return j == p.length();
    }
}
