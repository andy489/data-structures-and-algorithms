// https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/

// Solution: Hash Map of Last Seen Index — O(n) time, O(n) space
public class Solution {
    public int MinimumCardPickup(int[] cards) {
        Dictionary<int, int> lastIndexByCard = new Dictionary<int, int>();
        int best = int.MaxValue;
        for (int i = 0; i < cards.Length; i++) {
            if (lastIndexByCard.TryGetValue(cards[i], out int prev)) {
                best = Math.Min(best, i - prev + 1);
            }
            lastIndexByCard[cards[i]] = i;
        }
        return best == int.MaxValue ? -1 : best;
    }
}
