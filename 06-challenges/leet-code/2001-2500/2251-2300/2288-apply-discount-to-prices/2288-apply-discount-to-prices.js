// https://leetcode.com/problems/apply-discount-to-prices/

/**
 * @param {string} sentence
 * @param {number} discount
 * @return {string}
 */
var discountPrices = function(sentence, discount) {
    const words = sentence.split(" ");
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        if (/^\$[0-9]+$/.test(word)) {
            const cents = Number(word.substring(1)) * (100 - discount);
            const fraction = cents % 100;
            words[i] = "$" + Math.floor(cents / 100) + "." + (fraction < 10 ? "0" : "") + fraction;
        }
    }
    return words.join(" ");
};
