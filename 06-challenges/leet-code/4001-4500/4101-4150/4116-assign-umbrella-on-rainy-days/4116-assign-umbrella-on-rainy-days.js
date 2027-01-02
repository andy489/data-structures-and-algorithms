// https://leetcode.com/problems/assign-umbrella-on-rainy-days/

/**
 * @param {number[]} rain
 * @return {string[]}
 */
var assignUmbrella = function(rain) {
    const n = rain.length;
    const answer = [];
    let aliceCount = 0;
    let bobCount = 0;
    for (let i = 0; i < n; i++) {
        if (rain[i] === 0) {
            answer.push("None");
            continue;
        }
        const aliceNeeds = i + 1 < n && rain[i + 1] === 1;
        if (!aliceNeeds) {
            answer.push("Bob");
            bobCount++;
        } else if (aliceCount <= bobCount) {
            answer.push("Alice");
            aliceCount++;
        } else {
            answer.push("Bob");
            bobCount++;
        }
    }
    return answer;
};
