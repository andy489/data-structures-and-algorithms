// https://leetcode.com/problems/orders-with-maximum-quantity-above-average/

/*
SQL solution:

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
*/

class Solution {
}
