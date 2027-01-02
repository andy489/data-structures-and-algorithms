// https://leetcode.com/problems/lexicographically-largest-power-array/

// Solution: Greedy Block Splitting from the Highest Bit — O(15 * n) time, O(n) space
class Solution {
    public int[] largestPower(int[] nums) {
        int[] power = new int[15];

        // ordered blocks: the order between blocks is fixed, the order inside a block is free
        List<List<Integer>> blocks = new ArrayList<>();
        List<Integer> all = new ArrayList<>();
        for (int num : nums) {
            all.add(num);
        }
        blocks.add(all);

        for (int i = 0; i < 15; i++) {
            int bit = 14 - i;
            List<List<Integer>> next = new ArrayList<>();
            int prefixLen = 0;
            boolean stopped = false;

            for (List<Integer> block : blocks) {
                if (stopped) {
                    next.add(block);
                    continue;
                }

                List<Integer> with = new ArrayList<>();
                List<Integer> without = new ArrayList<>();
                for (int num : block) {
                    if (((num >> bit) & 1) == 1) {
                        with.add(num);
                    } else {
                        without.add(num);
                    }
                }

                prefixLen += with.size();
                if (without.isEmpty()) {
                    next.add(with);
                } else {
                    if (!with.isEmpty()) {
                        next.add(with);
                    }
                    next.add(without);
                    stopped = true;
                }
            }

            power[i] = prefixLen;
            blocks = next;
        }

        return power;
    }
}
