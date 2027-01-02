// https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/

/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexPalindromicPermutation = function(s, target) {
    const n = s.length;
    const halfLen = Math.floor(n / 2);
    const count = new Array(26).fill(0);
    for (let i = 0; i < n; i++) {
        count[s.charCodeAt(i) - 97]++;
    }

    let oddLetters = 0;
    let middle = "";
    const half = new Array(26);
    for (let c = 0; c < 26; c++) {
        if (count[c] % 2 === 1) {
            oddLetters++;
            middle = String.fromCharCode(97 + c);
        }
        half[c] = Math.floor(count[c] / 2);
    }
    if (oddLetters > 1) {
        return "";
    }

    // letters left in the half after using target[0..prefixLen), or null if it does not fit
    const fit = (prefixLen) => {
        const rest = half.slice();
        for (let k = 0; k < prefixLen; k++) {
            const c = target.charCodeAt(k) - 97;
            if (rest[c] === 0) {
                return null;
            }
            rest[c]--;
        }
        return rest;
    };

    const build = (first) => first + middle + first.split("").reverse().join("");

    // the whole first half equals target's first half: the palindrome is fixed
    if (fit(halfLen) !== null) {
        const candidate = build(target.substring(0, halfLen));
        if (candidate > target) {
            return candidate;
        }
    }

    // otherwise mismatch (with a bigger letter) at position i, as late as possible
    for (let i = halfLen - 1; i >= 0; i--) {
        const rest = fit(i);
        if (rest === null) {
            continue;
        }
        for (let c = target.charCodeAt(i) - 97 + 1; c < 26; c++) {
            if (rest[c] > 0) {
                rest[c]--;
                let first = target.substring(0, i) + String.fromCharCode(97 + c);
                for (let letter = 0; letter < 26; letter++) {
                    first += String.fromCharCode(97 + letter).repeat(rest[letter]);
                }
                return build(first);
            }
        }
    }
    return "";
};
