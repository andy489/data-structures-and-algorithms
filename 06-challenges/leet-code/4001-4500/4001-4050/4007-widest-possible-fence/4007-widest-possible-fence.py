# https://leetcode.com/problems/widest-possible-fence/

from collections import Counter


class Solution:
    def maximumWidth(self, planks: list[int]) -> int:
        countByValue = Counter(planks)
        vals = list(countByValue.keys())
        d = len(vals)
        answer = max(countByValue.values())

        pairsBySum = Counter()
        for i in range(d):
            for j in range(i, d):
                if i == j:
                    pairs = countByValue[vals[i]] // 2
                else:
                    pairs = min(countByValue[vals[i]], countByValue[vals[j]])
                if pairs > 0:
                    pairsBySum[vals[i] + vals[j]] += pairs

        for total, pairs in pairsBySum.items():
            answer = max(answer, pairs + countByValue.get(total, 0))
        return answer
