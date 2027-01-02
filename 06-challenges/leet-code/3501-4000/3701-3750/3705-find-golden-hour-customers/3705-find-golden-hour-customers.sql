-- https://leetcode.com/problems/find-golden-hour-customers/
-- Solution: Per-customer aggregation (total, peak-hour, rated orders, average rating) filtered by the four criteria
WITH customer_stats AS (
    SELECT
        customer_id,
        COUNT(*) AS total_orders,
        SUM(
            TIME(order_timestamp) BETWEEN '11:00:00' AND '14:00:00'
            OR TIME(order_timestamp) BETWEEN '18:00:00' AND '21:00:00'
        ) AS peak_orders,
        COUNT(order_rating) AS rated_orders,
        AVG(order_rating) AS avg_rating
    FROM restaurant_orders
    GROUP BY customer_id
)
SELECT
    customer_id,
    total_orders,
    ROUND(100 * peak_orders / total_orders) AS peak_hour_percentage,
    ROUND(avg_rating, 2) AS average_rating
FROM customer_stats
WHERE total_orders >= 3
    AND peak_orders * 100 >= 60 * total_orders
    AND rated_orders * 2 >= total_orders
    AND avg_rating >= 4.0
ORDER BY average_rating DESC, customer_id DESC;
