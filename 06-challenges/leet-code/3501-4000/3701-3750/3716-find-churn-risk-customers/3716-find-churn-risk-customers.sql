-- https://leetcode.com/problems/find-churn-risk-customers/
-- Solution: Window functions per user (first date, max amount, downgrade count, last event) then filter the four criteria
WITH history AS (
    SELECT
        user_id,
        event_date,
        event_type,
        plan_name,
        monthly_amount,
        MIN(event_date) OVER (PARTITION BY user_id) AS first_date,
        MAX(monthly_amount) OVER (PARTITION BY user_id) AS max_amount,
        SUM(event_type = 'downgrade') OVER (PARTITION BY user_id) AS downgrades,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_date DESC, event_id DESC) AS rn
    FROM subscription_events
)
SELECT
    user_id,
    plan_name AS current_plan,
    monthly_amount AS current_monthly_amount,
    max_amount AS max_historical_amount,
    DATEDIFF(event_date, first_date) AS days_as_subscriber
FROM history
WHERE rn = 1
    AND event_type <> 'cancel'
    AND downgrades >= 1
    AND monthly_amount < 0.5 * max_amount
    AND DATEDIFF(event_date, first_date) >= 60
ORDER BY days_as_subscriber DESC, user_id ASC;
