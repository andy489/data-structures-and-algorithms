// https://leetcode.com/problems/sender-with-largest-word-count/

// Solution: Hash Map of Word Counts — O(total length) time, O(s) space
public class Solution {
    public string LargestWordCount(string[] messages, string[] senders) {
        Dictionary<string, int> wordsBySender = new Dictionary<string, int>();
        for (int i = 0; i < messages.Length; i++) {
            int words = 1;
            foreach (char ch in messages[i]) {
                if (ch == ' ') {
                    words++;
                }
            }
            wordsBySender.TryGetValue(senders[i], out int current);
            wordsBySender[senders[i]] = current + words;
        }
        string best = "";
        int bestCount = 0;
        foreach (var entry in wordsBySender) {
            if (entry.Value > bestCount || (entry.Value == bestCount && string.CompareOrdinal(entry.Key, best) > 0)) {
                best = entry.Key;
                bestCount = entry.Value;
            }
        }
        return best;
    }
}
