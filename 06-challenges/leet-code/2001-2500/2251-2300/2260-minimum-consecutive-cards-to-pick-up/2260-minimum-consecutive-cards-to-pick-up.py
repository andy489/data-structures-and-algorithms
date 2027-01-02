# https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/

# Solution: Hash Map of Last Seen Index — O(n) time, O(n) space
class Solution:
    def minimumCardPickup(self, cards: list[int]) -> int:
        last_index_by_card = {}
        best = float("inf")
        for i, card in enumerate(cards):
            if card in last_index_by_card:
                best = min(best, i - last_index_by_card[card] + 1)
            last_index_by_card[card] = i
        return -1 if best == float("inf") else best
