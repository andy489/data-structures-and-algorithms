// https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/

// Solution: Merge Targets + Greedy Farthest Reach with Prefix Maximum — O((a + t) log t + C) time, O(C) space, C = max coordinate
class Solution {
    public int minSelection(int[][] availableIntervals, int[][] targetIntervals) {
        int maxCoord = 100000;

        // reach[x] = farthest right end among available intervals with start <= x
        int[] reach = new int[maxCoord + 2];
        for (int[] interval : availableIntervals) {
            reach[interval[0]] = Math.max(reach[interval[0]], interval[1]);
        }
        for (int x = 1; x <= maxCoord + 1; x++) {
            reach[x] = Math.max(reach[x], reach[x - 1]);
        }

        // merge targets into disjoint closed components (touching at a point merges)
        int[][] targets = targetIntervals.clone();
        Arrays.sort(targets, (p, q) -> Integer.compare(p[0], q[0]));
        List<int[]> components = new ArrayList<>();
        for (int[] target : targets) {
            if (!components.isEmpty() && target[0] <= components.get(components.size() - 1)[1]) {
                int[] last = components.get(components.size() - 1);
                last[1] = Math.max(last[1], target[1]);
            } else {
                components.add(new int[]{target[0], target[1]});
            }
        }

        int count = 0;
        int covered = 0; // every required point <= covered is already covered
        for (int[] component : components) {
            int a = component[0];
            int b = component[1];
            if (b <= covered) {
                continue;
            }
            while (covered < b) {
                if (covered >= a) {
                    // points just right of covered must be covered: need an end strictly beyond it
                    int next = reach[covered];
                    if (next <= covered) {
                        return -1;
                    }
                    covered = next;
                } else {
                    // the point a itself must be covered: need an interval with start <= a <= end
                    int next = reach[a];
                    if (next < a) {
                        return -1;
                    }
                    covered = next;
                }
                count++;
            }
        }
        return count;
    }
}
