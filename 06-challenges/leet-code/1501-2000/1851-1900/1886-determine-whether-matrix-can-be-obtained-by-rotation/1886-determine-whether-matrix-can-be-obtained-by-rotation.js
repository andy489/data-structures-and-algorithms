// https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/

var findRotation = function(mat, target) {
    const n = mat.length;

    const matches = (a, b) => {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (a[i][j] !== b[i][j]) return false;
            }
        }
        return true;
    };

    const rotate90 = (m) => {
        // Transpose
        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                [m[i][j], m[j][i]] = [m[j][i], m[i][j]];
            }
        }
        // Reverse each row
        for (let i = 0; i < n; i++) {
            m[i].reverse();
        }
    };

    for (let rotation = 0; rotation < 4; rotation++) {
        if (matches(mat, target)) return true;
        rotate90(mat);
    }
    return false;
};
