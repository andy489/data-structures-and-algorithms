// https://leetcode.com/problems/count-robot-groups/

/**
 * @param {number[]} position
 * @param {number[]} speed
 * @param {number} distance
 * @return {number}
 */
var countGroups = function(position, speed, distance) {
    const n = position.length;
    let groups = 1;
    let leaderSpeed = speed[n - 1]; // speed of the final rightmost robot of the group on the right
    for (let i = n - 2; i >= 0; i--) {
        const closeAtStart = position[i + 1] - position[i] <= distance;
        const catchesUp = speed[i] > leaderSpeed;
        if (!closeAtStart && !catchesUp) {
            groups++; // robot i never merges with the group on its right: it leads a new group
            leaderSpeed = speed[i];
        }
    }
    return groups;
};
