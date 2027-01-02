# https://leetcode.com/problems/assign-umbrella-on-rainy-days/

class Solution:
    def assignUmbrella(self, rain: list[int]) -> list[str]:
        n = len(rain)
        answer = []
        alice_count = 0
        bob_count = 0
        for i in range(n):
            if rain[i] == 0:
                answer.append("None")
                continue
            alice_needs = i + 1 < n and rain[i + 1] == 1
            if not alice_needs:
                answer.append("Bob")
                bob_count += 1
            elif alice_count <= bob_count:
                answer.append("Alice")
                alice_count += 1
            else:
                answer.append("Bob")
                bob_count += 1
        return answer
