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

var convertDateFormat = function(day) {
    const months = [
        "", "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    const [year, month, d] = day.split("-").map(Number);
    const date = new Date(year, month - 1, d);
    return `${days[date.getDay()]}, ${months[month]} ${d}, ${year}`;
};
