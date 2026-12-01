# 1867. Orders With Maximum Quantity Above Average

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/orders-with-maximum-quantity-above-average/

---

## Problem Statement

Table: `OrdersDetails`

```
+-------------+------+
| Column Name | Type |
+-------------+------+
| order_id    | int  |
| product_id  | int  |
| quantity    | int  |
+-------------+------+
```

`(order_id, product_id)` is the primary key (combination of columns with unique values) for this table.
A single order is represented as multiple rows, one row for each product in the order.
Each row of this table represents the product_id and quantity ordered of a product in an order identified by order_id.

You are running an e-commerce site that keeps track of orders. You want to do some analysis about the orders.

Write a solution to find the `order_id` of orders with a product whose **maximum quantity** is **strictly greater** than the **average quantity** of every order.

Return the result table in **any order**.

---

## Examples

**Example 1:**

```
Input:
OrdersDetails table:
+----------+------------+----------+
| order_id | product_id | quantity |
+----------+------------+----------+
| 1        | 1          | 12       |
| 1        | 2          | 10       |
| 1        | 3          | 15       |
| 2        | 1          | 8        |
| 2        | 4          | 4        |
| 2        | 5          | 6        |
| 3        | 3          | 5        |
| 3        | 4          | 18       |
| 4        | 5          | 2        |
| 4        | 6          | 8        |
| 5        | 7          | 1        |
| 5        | 8          | 2        |
+----------+------------+----------+

Output:
+----------+
| order_id |
+----------+
| 3        |
| 1        |
+----------+

Explanation:
The average quantity of each order is:
- order_id=1: (12+10+15)/3 = 12.333...
- order_id=2: (8+4+6)/3 = 6.0
- order_id=3: (5+18)/2 = 11.5
- order_id=4: (2+8)/2 = 5.0
- order_id=5: (1+2)/2 = 1.5
The maximum average quantity is 12.333... from order_id=1.
Orders with a product with quantity strictly greater than 12.333 are:
- order_id=1: quantity 15 > 12.333
- order_id=3: quantity 18 > 12.333
```

---

## Constraints

- `1 <= order_id <= 1000`
- `1 <= product_id <= 1000`
- `1 <= quantity <= 1000`
- Two rows in the table have the same `order_id` and the same `product_id`.
