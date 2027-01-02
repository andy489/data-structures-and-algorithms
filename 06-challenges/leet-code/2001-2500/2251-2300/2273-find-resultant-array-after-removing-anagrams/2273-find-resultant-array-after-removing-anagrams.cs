// https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/

// Solution: Single Pass with Sorted-Letters Key — O(n * L log L) time, O(n * L) space
public class Solution {
    public IList<string> RemoveAnagrams(string[] words) {
        List<string> kept = new List<string>();
        string prevKey = null;
        foreach (string word in words) {
            char[] letters = word.ToCharArray();
            Array.Sort(letters);
            string key = new string(letters);
            if (key != prevKey) {
                kept.Add(word);
                prevKey = key;
            }
        }
        return kept;
    }
}
