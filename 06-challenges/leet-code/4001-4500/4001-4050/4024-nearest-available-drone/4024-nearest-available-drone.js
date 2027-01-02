// https://leetcode.com/problems/nearest-available-drone/

/**
 * @param {number[][]} drones
 * @param {number[]} target
 * @return {number}
 */
var nearestDrone = function(drones, target) {
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < drones.length; i++) {
        const dist = Math.abs(drones[i][0] - target[0]) + Math.abs(drones[i][1] - target[1]);
        if (dist <= drones[i][2] && dist < bestDist) {
            best = i;
            bestDist = dist;
        }
    }
    return best;
};
