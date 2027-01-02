# https://leetcode.com/problems/sender-with-largest-word-count/

class Solution:
    def largestWordCount(self, messages: list[str], senders: list[str]) -> str:
        words_by_sender = {}
        for message, sender in zip(messages, senders):
            words_by_sender[sender] = words_by_sender.get(sender, 0) + message.count(' ') + 1
        best = ""
        best_count = 0
        for sender, count in words_by_sender.items():
            if count > best_count or (count == best_count and sender > best):
                best = sender
                best_count = count
        return best
