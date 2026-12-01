// https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/

var findRLEArray = function(encoded1, encoded2) {
    const result = [];
    let i = 0, j = 0;
    let rem1 = 0, rem2 = 0;

    while (i < encoded1.length && j < encoded2.length) {
        if (rem1 === 0) rem1 = encoded1[i][1];
        if (rem2 === 0) rem2 = encoded2[j][1];

        const prod = encoded1[i][0] * encoded2[j][0];
        const take = Math.min(rem1, rem2);

        if (result.length > 0 && result[result.length - 1][0] === prod) {
            result[result.length - 1][1] += take;
        } else {
            result.push([prod, take]);
        }

        rem1 -= take;
        rem2 -= take;
        if (rem1 === 0) i++;
        if (rem2 === 0) j++;
    }

    return result;
};
