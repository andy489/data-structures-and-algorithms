// https://leetcode.com/problems/sender-with-largest-word-count/

// Solution: Hash Map of Word Counts — O(total length) time, O(s) space
class Solution {
    public String largestWordCount(String[] messages, String[] senders) {
        Map<String, Integer> wordsBySender = new HashMap<>();
        for (int i = 0; i < messages.length; i++) {
            int words = 1;
            for (int j = 0; j < messages[i].length(); j++) {
                if (messages[i].charAt(j) == ' ') {
                    words++;
                }
            }
            wordsBySender.merge(senders[i], words, Integer::sum);
        }
        String best = "";
        int bestCount = 0;
        for (Map.Entry<String, Integer> entry : wordsBySender.entrySet()) {
            int count = entry.getValue();
            if (count > bestCount || (count == bestCount && entry.getKey().compareTo(best) > 0)) {
                best = entry.getKey();
                bestCount = count;
            }
        }
        return best;
    }
}
