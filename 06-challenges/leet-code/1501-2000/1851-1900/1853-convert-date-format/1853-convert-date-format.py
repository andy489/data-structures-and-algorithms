# https://leetcode.com/problems/convert-date-format/

# SQL Solution: DATE_FORMAT — O(n) time, O(n) space
#
# SELECT DATE_FORMAT(day, '%W, %M %e, %Y') AS day
# FROM Days;
#
# Format specifiers:
#   %W — full weekday name  (e.g. Tuesday)
#   %M — full month name    (e.g. April)
#   %e — day without zeros  (e.g. 9)
#   %Y — 4-digit year       (e.g. 2022)

from datetime import datetime

class Solution:
    def convertDateFormat(self, day: str) -> str:
        dt = datetime.strptime(day, "%Y-%m-%d")
        return dt.strftime("%A, %B %-d, %Y")
