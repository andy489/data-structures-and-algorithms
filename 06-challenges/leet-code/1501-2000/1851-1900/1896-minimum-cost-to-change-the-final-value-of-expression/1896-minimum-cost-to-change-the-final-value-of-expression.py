# https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/

from typing import List


class Solution:
    def minOperationsToFlip(self, expression: str) -> int:
        # Each stack entry: [cost0, cost1]
        #   cost0 = min ops to make sub-expression evaluate to 0
        #   cost1 = min ops to make sub-expression evaluate to 1
        val_stack: List[List[int]] = []
        op_stack: List[str] = []

        def merge(left: List[int], right: List[int], op: str) -> List[int]:
            if op == '&':
                keep0 = min(left[0] + right[0], left[0] + right[1], left[1] + right[0])
                keep1 = left[1] + right[1]
                flip0 = 1 + left[0] + right[0]
                flip1 = 1 + min(left[1] + right[0], left[0] + right[1], left[1] + right[1])
            else:  # '|'
                keep0 = left[0] + right[0]
                keep1 = min(left[1] + right[0], left[0] + right[1], left[1] + right[1])
                flip0 = 1 + min(left[0] + right[0], left[0] + right[1], left[1] + right[0])
                flip1 = 1 + left[1] + right[1]
            return [min(keep0, flip0), min(keep1, flip1)]

        for c in expression:
            if c == '(':
                op_stack.append('(')
            elif c in '&|':
                op_stack.append(c)
            else:
                if c == '0':
                    val_stack.append([0, 1])
                elif c == '1':
                    val_stack.append([1, 0])
                else:  # ')'
                    op_stack.pop()  # remove matching '('
                # Eagerly reduce while top operator is '&' or '|'
                while op_stack and op_stack[-1] != '(':
                    op = op_stack.pop()
                    right = val_stack.pop()
                    left = val_stack.pop()
                    val_stack.append(merge(left, right, op))

        cost0, cost1 = val_stack[0]
        return cost1 if cost0 == 0 else cost0
