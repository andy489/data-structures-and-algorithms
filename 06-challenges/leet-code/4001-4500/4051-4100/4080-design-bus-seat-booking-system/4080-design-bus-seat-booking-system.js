// https://leetcode.com/problems/design-bus-seat-booking-system/

/**
 * @param {number} n
 */
var BusBooking = function (n) {
    this.costBySeat = new Map();
    this.total = 0;
};

/**
 * @param {string} seat
 * @return {void}
 */
BusBooking.prototype.toggle = function (seat) {
    if (this.costBySeat.has(seat)) {
        this.total -= this.costBySeat.get(seat);
        this.costBySeat.delete(seat);
        return;
    }

    const letter = seat[0];
    let cost = 1;
    if (letter === 'A' || letter === 'D') {
        const middle = letter === 'A' ? 'B' : 'C';
        if (this.costBySeat.has(middle + seat.slice(1))) {
            cost = 3;
        }
    }
    this.costBySeat.set(seat, cost);
    this.total += cost;
};

/**
 * @return {number}
 */
BusBooking.prototype.getTotalTime = function () {
    return this.total;
};

/**
 * @return {number}
 */
BusBooking.prototype.getMinTime = function () {
    return this.costBySeat.size;
};

/**
 * Your BusBooking object will be instantiated and called as such:
 * var obj = new BusBooking(n)
 * obj.toggle(seat)
 * var param_2 = obj.getTotalTime()
 * var param_3 = obj.getMinTime()
 */
