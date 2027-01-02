// https://leetcode.com/problems/widest-possible-fence/

/**
 * @param {number[]} planks
 * @return {number}
 */
var maximumWidth = function(planks) {
    const countByValue = new Map();
    for (const plank of planks) {
        countByValue.set(plank, (countByValue.get(plank) || 0) + 1);
    }
    const vals = Array.from(countByValue.keys());
    const d = vals.length;
    let answer = 1;
    for (const cnt of countByValue.values()) {
        answer = Math.max(answer, cnt);
    }

    const pairsBySum = new Map();
    for (let i = 0; i < d; i++) {
        for (let j = i; j < d; j++) {
            const pairs = (i === j)
                ? Math.floor(countByValue.get(vals[i]) / 2)
                : Math.min(countByValue.get(vals[i]), countByValue.get(vals[j]));
            if (pairs > 0) {
                const sum = vals[i] + vals[j];
                pairsBySum.set(sum, (pairsBySum.get(sum) || 0) + pairs);
            }
        }
    }

    for (const [sum, pairs] of pairsBySum) {
        answer = Math.max(answer, pairs + (countByValue.get(sum) || 0));
    }
    return answer;
};
