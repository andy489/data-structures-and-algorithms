# 1867. Orders With Maximum Quantity Above Average — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/orders-with-maximum-quantity-above-average/

---

## Solution: Subquery with MAX of AVG — O(n) time, O(n) space

**Idea:** Compute the average quantity per order, find the maximum of those averages, then return the orders that have at least one product with quantity strictly greater than that maximum average.

**Algorithm:**
1. Compute `avg_qty` per `order_id` using `AVG(quantity)` grouped by `order_id`.
2. Find the global maximum average: `MAX(avg_qty)` over all orders.
3. For each `order_id`, find its own `MAX(quantity)`.
4. Return `order_id` values whose maximum product quantity exceeds the global maximum average.

**SQL:**

```sql
SELECT order_id
FROM OrdersDetails
GROUP BY order_id
HAVING MAX(quantity) > (
    SELECT MAX(avg_qty)
    FROM (
        SELECT AVG(quantity) AS avg_qty
        FROM OrdersDetails
        GROUP BY order_id
    ) AS order_avgs
);
```

**Complexity:**

| | |
|---|---|
| Time | O(n) — two passes over OrdersDetails |
| Space | O(n) — subquery materialises one row per order |
