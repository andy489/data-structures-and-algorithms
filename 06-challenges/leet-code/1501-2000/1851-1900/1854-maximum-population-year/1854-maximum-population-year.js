// https://leetcode.com/problems/maximum-population-year/

var maximumPopulation = function(logs) {
    const diff = new Array(101).fill(0); // years 1950..2050 → indices 0..100
    for (const [birth, death] of logs) {
        diff[birth - 1950]++;
        diff[death - 1950]--;
    }
    let maxPop = 0, bestYear = 1950, pop = 0;
    for (let i = 0; i < 101; i++) {
        pop += diff[i];
        if (pop > maxPop) {
            maxPop = pop;
            bestYear = 1950 + i;
        }
    }
    return bestYear;
};
