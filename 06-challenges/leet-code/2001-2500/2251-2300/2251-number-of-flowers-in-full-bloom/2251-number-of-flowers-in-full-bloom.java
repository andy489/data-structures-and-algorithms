// https://leetcode.com/problems/number-of-flowers-in-full-bloom/

// Solution: Sorted Starts and Ends + Binary Search — O((n + m) log m) time, O(m) space
class Solution {
    public int[] fullBloomFlowers(int[][] flowers, int[] people) {
        int m = flowers.length;
        int[] starts = new int[m];
        int[] ends = new int[m];
        for (int i = 0; i < m; i++) {
            starts[i] = flowers[i][0];
            ends[i] = flowers[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);

        int[] answer = new int[people.length];
        for (int i = 0; i < people.length; i++) {
            int started = firstAtLeast(starts, people[i] + 1); // starts <= people[i]
            int ended = firstAtLeast(ends, people[i]);         // ends < people[i]
            answer[i] = started - ended;
        }
        return answer;
    }

    // index of the first element >= target (arr.length if none)
    private int firstAtLeast(int[] arr, int target) {
        int lo = 0;
        int hi = arr.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (arr[mid] >= target) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }
}
