// https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/

/**
 * @param {number[]} monsters
 * @param {number[][]} boosts
 * @return {number}
 */
var minInitialStrength = function(monsters, boosts) {
    const n = monsters.length;
    const diff = new Array(n + 1).fill(0);
    for (const [l, r, v] of boosts) {
        diff[l] += v;
        diff[r + 1] -= v;
    }
    const bonus = new Array(n);
    let running = 0;
    for (let i = 0; i < n; i++) {
        running += diff[i];
        bonus[i] = running;
    }
    let required = 0; // minimum strength needed before the current monster to beat the whole suffix
    for (let i = n - 1; i >= 0; i--) {
        const need = Math.max(0, monsters[i] - bonus[i]);
        if (required > 0) {
            required = Math.max(need, required + monsters[i]);
        } else {
            required = need;
        }
    }
    return required;
};
