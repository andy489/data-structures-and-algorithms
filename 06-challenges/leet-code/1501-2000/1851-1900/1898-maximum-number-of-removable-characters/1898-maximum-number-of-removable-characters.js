// https://leetcode.com/problems/maximum-number-of-removable-characters/

var maximumRemovals = function(s, p, removable) {
    const isSubseq = function(k) {
        const removed = new Set(removable.slice(0, k));
        let j = 0;
        for (let i = 0; i < s.length && j < p.length; i++) {
            if (!removed.has(i) && s[i] === p[j]) {
                j++;
            }
        }
        return j === p.length;
    };

    let lo = 0, hi = removable.length, ans = 0;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (isSubseq(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
};
