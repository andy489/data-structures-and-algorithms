// https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/

/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function(s) {
    const n = s.length;
    const vals = [];
    for (let i = 0; i < n; i++) {
        vals.push(s.charCodeAt(i) - 97);
    }
    let best = Infinity;
    for (let rotations = 0; rotations < n; rotations++) {
        // the rotated string t has t[i] = s[(rotations + i) % n]
        let cost = rotations;
        for (let i = 0; i < Math.floor(n / 2); i++) {
            const diff = Math.abs(vals[(rotations + i) % n] - vals[(rotations + n - 1 - i) % n]);
            cost += Math.min(diff, 26 - diff); // cheapest way to make the pair equal by incrementing cyclically
        }
        best = Math.min(best, cost);
    }
    return best;
};
