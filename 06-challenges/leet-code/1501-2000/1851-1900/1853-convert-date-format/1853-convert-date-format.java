// https://leetcode.com/problems/convert-date-format/

// SQL Solution: DATE_FORMAT — O(n) time, O(n) space
//
// SELECT DATE_FORMAT(day, '%W, %M %e, %Y') AS day
// FROM Days;
//
// Format specifiers:
//   %W — full weekday name  (e.g. Tuesday)
//   %M — full month name    (e.g. April)
//   %e — day without zeros  (e.g. 9)
//   %Y — 4-digit year       (e.g. 2022)

class Solution {
    public String convertDateFormat(String day) {
        // Parse "YYYY-MM-DD" and reformat to "DayName, MonthName D, YYYY"
        String[] months = {
            "", "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        };
        String[] parts = day.split("-");
        int year = Integer.parseInt(parts[0]);
        int month = Integer.parseInt(parts[1]);
        int d = Integer.parseInt(parts[2]);

        // Compute day-of-week via Zeller's congruence (0=Sunday)
        if (month < 3) {
            month += 12;
            year--;
        }
        int k = year % 100;
        int j = year / 100;
        int h = (d + (13 * (month + 1)) / 5 + k + k / 4 + j / 4 - 2 * j) % 7;
        int dow = ((h + 5) % 7); // 0=Sunday
        String[] days = {"Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"};

        int origMonth = Integer.parseInt(parts[1]);
        return days[dow] + ", " + months[origMonth] + " " + Integer.parseInt(parts[2]) + ", " + parts[0];
    }
}
