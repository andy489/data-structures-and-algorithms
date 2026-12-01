// https://leetcode.com/problems/finding-pairs-with-a-certain-sum/

// Solution: Hash Map on nums2 — O(n1 + n2) constructor, O(1) add, O(n1) count; O(n2) space
class FindSumPairs {
    private int[] nums1;
    private int[] nums2;
    private HashMap<Integer, Integer> freq;

    public FindSumPairs(int[] nums1, int[] nums2) {
        this.nums1 = nums1;
        this.nums2 = nums2;
        freq = new HashMap<>();
        for (int v : nums2) {
            freq.merge(v, 1, Integer::sum);
        }
    }

    public void add(int index, int val) {
        int oldVal = nums2[index];
        freq.merge(oldVal, -1, Integer::sum);
        if (freq.get(oldVal) == 0) {
            freq.remove(oldVal);
        }
        nums2[index] += val;
        freq.merge(nums2[index], 1, Integer::sum);
    }

    public int count(int tot) {
        int pairs = 0;
        for (int v : nums1) {
            int need = tot - v;
            pairs += freq.getOrDefault(need, 0);
        }
        return pairs;
    }
}
