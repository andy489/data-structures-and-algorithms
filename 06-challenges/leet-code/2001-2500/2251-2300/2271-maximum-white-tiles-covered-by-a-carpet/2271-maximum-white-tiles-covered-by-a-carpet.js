// https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/

// Solution: Sort + Sliding Window over Tiles — O(n log n) time, O(1) extra space
/**
 * @param {number[][]} tiles
 * @param {number} carpetLen
 * @return {number}
 */
var maximumWhiteTiles = function(tiles, carpetLen) {
    tiles.sort((a, b) => a[0] - b[0]);
    const n = tiles.length;
    let best = 0;
    let covered = 0;
    let j = 0;
    for (let i = 0; i < n; i++) {
        if (j < i) {
            j = i;
            covered = 0;
        }
        const end = tiles[i][0] + carpetLen - 1;
        while (j < n && tiles[j][1] <= end) {
            covered += tiles[j][1] - tiles[j][0] + 1;
            j++;
        }
        let partial = 0;
        if (j < n) {
            partial = Math.max(0, end - tiles[j][0] + 1);
        }
        best = Math.max(best, covered + partial);
        if (j > i) {
            covered -= tiles[i][1] - tiles[i][0] + 1;
        }
    }
    return best;
};
