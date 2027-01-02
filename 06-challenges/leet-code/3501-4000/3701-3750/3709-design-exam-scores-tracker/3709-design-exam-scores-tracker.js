// https://leetcode.com/problems/design-exam-scores-tracker/

// Solution: Prefix Sums + Binary Search — O(1) record, O(log n) totalScore, O(n) space
// Sums stay below 10^5 * 10^9 = 10^14 < 2^53, so plain numbers are exact.
var ExamTracker = function() {
    this.times = [];
    this.prefix = [0]; // prefix[i] = sum of the first i scores
};

/** 
 * @param {number} time 
 * @param {number} score
 * @return {void}
 */
ExamTracker.prototype.record = function(time, score) {
    this.times.push(time);
    this.prefix.push(this.prefix[this.prefix.length - 1] + score);
};

// index of the first recorded time >= target (times.length if none)
ExamTracker.prototype.firstAtLeast = function(target) {
    let lo = 0;
    let hi = this.times.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (this.times[mid] >= target) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};

/** 
 * @param {number} startTime 
 * @param {number} endTime
 * @return {number}
 */
ExamTracker.prototype.totalScore = function(startTime, endTime) {
    const lo = this.firstAtLeast(startTime);
    const hi = this.firstAtLeast(endTime + 1);
    return this.prefix[hi] - this.prefix[lo];
};

/** 
 * Your ExamTracker object will be instantiated and called as such:
 * var obj = new ExamTracker()
 * obj.record(time,score)
 * var param_2 = obj.totalScore(startTime,endTime)
 */
