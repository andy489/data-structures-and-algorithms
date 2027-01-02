// https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/

// Solution: Hash Map of Last Seen Index — O(n) time, O(n) space
/**
 * @param {number[]} cards
 * @return {number}
 */
var minimumCardPickup = function(cards) {
    const lastIndexByCard = new Map();
    let best = Infinity;
    for (let i = 0; i < cards.length; i++) {
        if (lastIndexByCard.has(cards[i])) {
            best = Math.min(best, i - lastIndexByCard.get(cards[i]) + 1);
        }
        lastIndexByCard.set(cards[i], i);
    }
    return best === Infinity ? -1 : best;
};
