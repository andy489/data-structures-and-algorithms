// https://leetcode.com/problems/number-of-flowers-in-full-bloom/

// Solution: Sorted Starts and Ends + Binary Search — O((n + m) log m) time, O(m) space
public class Solution {
    public int[] FullBloomFlowers(int[][] flowers, int[] people) {
        int m = flowers.Length;
        int[] starts = new int[m];
        int[] ends = new int[m];
        for (int i = 0; i < m; i++) {
            starts[i] = flowers[i][0];
            ends[i] = flowers[i][1];
        }
        Array.Sort(starts);
        Array.Sort(ends);

        int[] answer = new int[people.Length];
        for (int i = 0; i < people.Length; i++) {
            int started = FirstAtLeast(starts, people[i] + 1); // starts <= people[i]
            int ended = FirstAtLeast(ends, people[i]);         // ends < people[i]
            answer[i] = started - ended;
        }
        return answer;
    }

    // index of the first element >= target (arr.Length if none)
    private int FirstAtLeast(int[] arr, int target) {
        int lo = 0;
        int hi = arr.Length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (arr[mid] >= target) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }
}
