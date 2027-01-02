// https://leetcode.com/problems/count-frequency-staircase-subarrays-i/

/**
 * @param {number[]} nums
 * @return {number}
 */
var countStaircase = function (nums) {
    const n = nums.length;
    const countByValue = new Int32Array(100001);
    const firstSeen = new Int32Array(n);
    let res = 0;

    for (let i = 0; i < n; i++) {
        let distinct = 0;
        let k = 1;
        let target = 1;

        for (let j = i; j < n; j++) {
            const value = nums[j];
            if (countByValue[value] === 0) {
                firstSeen[distinct++] = value;
            }
            countByValue[value]++;

            // only lengths 1, 3, 6, 10, ... can be a staircase
            if (j - i + 1 === target) {
                if (distinct === k) {
                    let ok = true;
                    for (let t = 0; t < distinct; t++) {
                        if (countByValue[firstSeen[t]] !== t + 1) {
                            ok = false;
                            break;
                        }
                    }
                    if (ok) {
                        res++;
                    }
                }
                k++;
                target += k;
            }
        }

        for (let t = 0; t < distinct; t++) {
            countByValue[firstSeen[t]] = 0;
        }
    }

    return res;
};
