# https://leetcode.com/problems/count-robot-groups/

class Solution:
    def countGroups(self, position: list[int], speed: list[int], distance: int) -> int:
        n = len(position)
        groups = 1
        leader_speed = speed[-1]  # speed of the final rightmost robot of the group on the right
        for i in range(n - 2, -1, -1):
            close_at_start = position[i + 1] - position[i] <= distance
            catches_up = speed[i] > leader_speed
            if not close_at_start and not catches_up:
                groups += 1  # robot i never merges with the group on its right: it leads a new group
                leader_speed = speed[i]
        return groups
