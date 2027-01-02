// https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/

// Solution: Hash Map of Last Seen Index — O(n) time, O(n) space
class Solution {
    public int minimumCardPickup(int[] cards) {
        Map<Integer, Integer> lastIndexByCard = new HashMap<>();
        int best = Integer.MAX_VALUE;
        for (int i = 0; i < cards.length; i++) {
            Integer prev = lastIndexByCard.get(cards[i]);
            if (prev != null) {
                best = Math.min(best, i - prev + 1);
            }
            lastIndexByCard.put(cards[i], i);
        }
        return best == Integer.MAX_VALUE ? -1 : best;
    }
}
