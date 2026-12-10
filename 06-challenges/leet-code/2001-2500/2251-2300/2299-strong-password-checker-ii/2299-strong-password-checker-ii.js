// https://leetcode.com/problems/strong-password-checker-ii/

/**
 * @param {string} password
 * @return {boolean}
 */
var strongPasswordCheckerII = function (password) {
    const n = password.length;
    if (n < 8) {
        return false;
    }

    let hasLower = false;
    let hasUpper = false;
    let hasDigit = false;
    let hasSpecial = false;
    for (let i = 0; i < n; i++) {
        const c = password[i];
        if (i > 0 && c === password[i - 1]) {
            return false;
        }
        if (c >= 'a' && c <= 'z') {
            hasLower = true;
        } else if (c >= 'A' && c <= 'Z') {
            hasUpper = true;
        } else if (c >= '0' && c <= '9') {
            hasDigit = true;
        } else {
            hasSpecial = true;
        }
    }
    return hasLower && hasUpper && hasDigit && hasSpecial;
};
