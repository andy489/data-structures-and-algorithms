# 4080. Design Bus Seat Booking System — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/design-bus-seat-booking-system/

---

## Solution: Hash Map of Booked Seats with Frozen Costs — O(1) time per operation, O(m) space

**Idea:** Keep a hash map from every currently booked seat to the cost it was charged when it was booked. Because a seat's cost is fixed at booking time, freeing it simply subtracts the stored cost, so a running `total` always equals the answer of `getTotalTime`.

For `getMinTime`, a delay only happens when a window seat is booked **after** its adjacent middle seat. Booking all window seats first and all middle seats afterwards never triggers a delay, so every booked seat costs exactly 1 second. The minimum is therefore just the number of booked seats, which is the size of the map.

**Algorithm:**
1. Constructor: create an empty map `costBySeat` and set `total = 0`. The number of rows `n` is not needed.
2. `toggle(seat)`:
   1. If `seat` is booked, remove it from the map and subtract its stored cost from `total`.
   2. Otherwise compute the cost: `1` for a middle seat (`B`, `C`); for a window seat (`A`, `D`), `3` if the adjacent middle seat in the same row (`B` for `A`, `C` for `D`) is in the map, else `1`.
   3. Store the cost in the map and add it to `total`.
3. `getTotalTime()`: return `total`.
4. `getMinTime()`: return the number of entries in the map.

**Complexity:**

| | |
|---|---|
| Time | O(1) per operation (expected, hash map lookups) |
| Space | O(m) — `m` is the number of currently booked seats |
