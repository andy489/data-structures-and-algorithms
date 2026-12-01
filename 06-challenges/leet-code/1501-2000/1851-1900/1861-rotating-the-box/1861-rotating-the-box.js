// https://leetcode.com/problems/rotating-the-box/

var rotateTheBox = function(box) {
    const m = box.length, n = box[0].length;
    for (let i = 0; i < m; i++) {
        let emptySlot = n - 1;
        for (let j = n - 1; j >= 0; j--) {
            if (box[i][j] === '*') {
                emptySlot = j - 1;
            } else if (box[i][j] === '#') {
                box[i][j] = '.';
                box[i][emptySlot] = '#';
                emptySlot--;
            }
        }
    }
    const rotated = Array.from({ length: n }, () => new Array(m).fill('.'));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            rotated[j][m - 1 - i] = box[i][j];
        }
    }
    return rotated;
};
