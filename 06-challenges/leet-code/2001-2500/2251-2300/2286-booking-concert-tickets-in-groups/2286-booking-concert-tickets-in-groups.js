// https://leetcode.com/problems/booking-concert-tickets-in-groups/

/**
 * @param {number} n
 * @param {number} m
 */
var BookMyShow = function(n, m) {
    this.n = n;
    this.m = m;
    let size = 1;
    while (size < n) {
        size <<= 1;
    }
    this.size = size;
    this.maxFree = new Array(2 * size).fill(0); // max free seats of a single row in the node's range
    this.sumFree = new Array(2 * size).fill(0); // total free seats in the node's range (<= 5 * 10^13, exact in a double)
    for (let i = 0; i < n; i++) {
        this.maxFree[size + i] = m;
        this.sumFree[size + i] = m;
    }
    for (let i = size - 1; i >= 1; i--) {
        this.maxFree[i] = Math.max(this.maxFree[2 * i], this.maxFree[2 * i + 1]);
        this.sumFree[i] = this.sumFree[2 * i] + this.sumFree[2 * i + 1];
    }
    this.firstOpenRow = 0; // every row before this one is full
};

/**
 * @param {number} k
 * @param {number} maxRow
 * @return {number[]}
 */
BookMyShow.prototype.gather = function(k, maxRow) {
    if (this.maxFree[1] < k) {
        return [];
    }
    // leftmost row with at least k free seats
    let node = 1;
    while (node < this.size) {
        if (this.maxFree[2 * node] >= k) {
            node = 2 * node;
        } else {
            node = 2 * node + 1;
        }
    }
    const row = node - this.size;
    if (row > maxRow) {
        return [];
    }
    const seat = this.m - this.maxFree[node];
    this._update(row, this.maxFree[node] - k);
    return [row, seat];
};

/**
 * @param {number} k
 * @param {number} maxRow
 * @return {boolean}
 */
BookMyShow.prototype.scatter = function(k, maxRow) {
    if (this._sumFree(maxRow) < k) {
        return false;
    }
    let need = k;
    while (need > 0) {
        const free = this.maxFree[this.size + this.firstOpenRow];
        if (free === 0) {
            this.firstOpenRow++;
            continue;
        }
        const take = Math.min(free, need);
        this._update(this.firstOpenRow, free - take);
        need -= take;
    }
    return true;
};

BookMyShow.prototype._update = function(row, free) {
    let node = this.size + row;
    this.maxFree[node] = free;
    this.sumFree[node] = free;
    for (node >>= 1; node >= 1; node >>= 1) {
        this.maxFree[node] = Math.max(this.maxFree[2 * node], this.maxFree[2 * node + 1]);
        this.sumFree[node] = this.sumFree[2 * node] + this.sumFree[2 * node + 1];
    }
};

// total free seats in rows [0, maxRow]
BookMyShow.prototype._sumFree = function(maxRow) {
    let total = 0;
    let lo = this.size;
    let hi = this.size + maxRow + 1; // half-open [lo, hi)
    while (lo < hi) {
        if (lo & 1) {
            total += this.sumFree[lo++];
        }
        if (hi & 1) {
            total += this.sumFree[--hi];
        }
        lo >>= 1;
        hi >>= 1;
    }
    return total;
};

/**
 * Your BookMyShow object will be instantiated and called as such:
 * var obj = new BookMyShow(n, m)
 * var param_1 = obj.gather(k,maxRow)
 * var param_2 = obj.scatter(k,maxRow)
 */
