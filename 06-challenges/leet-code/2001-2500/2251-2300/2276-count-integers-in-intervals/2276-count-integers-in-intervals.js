// https://leetcode.com/problems/count-integers-in-intervals/

var CountIntervals = function() {
    this.starts = [];
    this.ends = [];
    this.total = 0;
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {void}
 */
CountIntervals.prototype.add = function(left, right) {
    // first interval with end >= left - 1
    let lo = 0;
    let hi = this.ends.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (this.ends[mid] >= left - 1) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    const i = lo;
    // first interval with start > right + 1
    lo = i;
    hi = this.starts.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (this.starts[mid] > right + 1) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    const j = lo;
    if (i < j) {
        for (let k = i; k < j; k++) {
            this.total -= this.ends[k] - this.starts[k] + 1;
        }
        left = Math.min(left, this.starts[i]);
        right = Math.max(right, this.ends[j - 1]);
    }
    this.starts.splice(i, j - i, left);
    this.ends.splice(i, j - i, right);
    this.total += right - left + 1;
};

/**
 * @return {number}
 */
CountIntervals.prototype.count = function() {
    return this.total;
};

/** 
 * Your CountIntervals object will be instantiated and called as such:
 * var obj = new CountIntervals()
 * obj.add(left,right)
 * var param_2 = obj.count()
 */
