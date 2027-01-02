// https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/

/**
 * @param {number} period
 * @param {number[]} lights
 * @param {number[]} arrivalTime
 * @return {number}
 */
var minPenalty = function(period, lights, arrivalTime) {
    let best = 0;
    for (const light of lights) {
        best = Math.max(best, light);
    }
    let penalty = 0;
    for (const arrival of arrivalTime) {
        const r = arrival % period;
        if (r >= best) {
            penalty = Math.max(penalty, period - r);
        }
    }
    return penalty;
};
