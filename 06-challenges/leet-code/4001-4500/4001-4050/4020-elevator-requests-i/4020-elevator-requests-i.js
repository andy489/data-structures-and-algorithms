// https://leetcode.com/problems/elevator-requests-i/

/**
 * @param {number} n
 * @param {number[]} requests
 * @return {number}
 */
var elevatorRequests = function(n, requests) {
    let total = 0;
    let floor = 0;
    for (const request of requests) {
        total += Math.abs(request - floor);
        floor = request;
    }
    return total;
};
