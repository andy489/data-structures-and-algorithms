// https://leetcode.com/problems/decrypt-the-message/

/**
 * @param {string} s
 * @return {string}
 */
var decryptMessage = function(s) {
    const words = [];
    for (const token of s.split(" ")) {
        const hash = token.indexOf("#");
        const shift = Number(token.substring(hash + 1)) % 26;
        let word = "";
        for (let i = 0; i < hash; i++) {
            word += String.fromCharCode(97 + (token.charCodeAt(i) - 97 - shift + 26) % 26);
        }
        words.push(word);
    }
    return words.join(" ");
};
