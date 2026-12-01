// https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/

var twoEggDrop = function(n) {
    // With k moves, dropping egg1 from floors k, k+(k-1), ... covers k*(k+1)/2 floors.
    // Find minimum k such that k*(k+1)/2 >= n.
    let k = 1;
    while (k * (k + 1) / 2 < n) {
        k++;
    }
    return k;
};
