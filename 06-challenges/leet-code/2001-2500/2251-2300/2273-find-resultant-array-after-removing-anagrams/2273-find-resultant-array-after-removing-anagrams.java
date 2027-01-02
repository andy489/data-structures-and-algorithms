// https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/

// Solution: Single Pass with Sorted-Letters Key — O(n * L log L) time, O(n * L) space
class Solution {
    public List<String> removeAnagrams(String[] words) {
        List<String> kept = new ArrayList<>();
        String prevKey = null;
        for (String word : words) {
            char[] letters = word.toCharArray();
            Arrays.sort(letters);
            String key = new String(letters);
            if (!key.equals(prevKey)) {
                kept.add(word);
                prevKey = key;
            }
        }
        return kept;
    }
}
