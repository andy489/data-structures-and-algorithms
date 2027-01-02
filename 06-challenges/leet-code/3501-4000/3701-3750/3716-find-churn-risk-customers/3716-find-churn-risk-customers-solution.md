# 3716. Find Churn Risk Customers — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/find-churn-risk-customers/

---

## Solution: SQL — Window Functions over Each User's Event History

**Idea:** All four criteria depend on a user's whole history plus their last event. Window functions partitioned by `user_id` attach the history aggregates (first date, maximum amount, number of downgrades) to every row, and `ROW_NUMBER()` ordered by date descending picks the last event. Keeping only the last row per user leaves one row carrying everything needed to apply the filters.

**Algorithm:**
1. In a CTE `history`, for every event compute over `PARTITION BY user_id`:
   - `first_date` = `MIN(event_date)`
   - `max_amount` = `MAX(monthly_amount)`
   - `downgrades` = `SUM(event_type = 'downgrade')`
   - `rn` = `ROW_NUMBER()` ordered by `event_date DESC, event_id DESC` (so `rn = 1` is the last event)
2. Keep the rows with `rn = 1` (the current state) and filter:
   - `event_type <> 'cancel'` — the subscription is still active
   - `downgrades >= 1`
   - `monthly_amount < 0.5 * max_amount` — the current revenue is below 50% of the historical maximum
   - `DATEDIFF(event_date, first_date) >= 60` — the last event date is the end of the period
3. Output `plan_name` as `current_plan`, `monthly_amount` as `current_monthly_amount`, `max_amount` as `max_historical_amount` and the date difference as `days_as_subscriber`.
4. Order by `days_as_subscriber DESC`, then `user_id ASC`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — partitioning and sorting for the window functions |
| Space | O(n) — window buffers for all rows |
