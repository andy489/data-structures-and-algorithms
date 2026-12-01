// https://leetcode.com/problems/incremental-memory-leak/

var memLeak = function(memory1, memory2) {
    let i = 1;
    while (i <= memory1 || i <= memory2) {
        if (memory1 >= memory2) {
            memory1 -= i;
        } else {
            memory2 -= i;
        }
        i++;
    }
    return [i, memory1, memory2];
};
