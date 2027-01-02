// https://leetcode.com/problems/find-mismatched-segments-between-two-strings/

// Solution: Single Pass over Mismatch Runs — O(n) time, O(n) space
class Solution {
    public List<List<String>> findMismatchedSegments(String s1, String s2) {
        int n = s1.length();
        List<List<String>> segments = new ArrayList<>();
        int i = 0;
        while (i < n) {
            if (s1.charAt(i) == s2.charAt(i)) {
                i++;
                continue;
            }
            int start = i;
            while (i < n && s1.charAt(i) != s2.charAt(i)) {
                i++;
            }
            List<String> segment = new ArrayList<>();
            segment.add(s1.substring(start, i));
            segment.add(s2.substring(start, i));
            segments.add(segment);
        }
        return segments;
    }
}
