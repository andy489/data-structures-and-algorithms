// https://leetcode.com/problems/find-mismatched-segments-between-two-strings/

// Solution: Single Pass over Mismatch Runs — O(n) time, O(n) space
public class Solution {
    public IList<IList<string>> FindMismatchedSegments(string s1, string s2) {
        int n = s1.Length;
        IList<IList<string>> segments = new List<IList<string>>();
        int i = 0;
        while (i < n) {
            if (s1[i] == s2[i]) {
                i++;
                continue;
            }
            int start = i;
            while (i < n && s1[i] != s2[i]) {
                i++;
            }
            IList<string> segment = new List<string>();
            segment.Add(s1.Substring(start, i - start));
            segment.Add(s2.Substring(start, i - start));
            segments.Add(segment);
        }
        return segments;
    }
}
