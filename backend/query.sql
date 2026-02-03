SELECT CONCAT(c.first_name,' ', c.last_name) AS full_name
FROM customers c 
JOIN orders o 
    ON c.id = o.customer_id
JOIN order_items oi 
    ON o.id = oi.order_id
WHERE c.country = 'Singapore'
    AND YEAR(o.order_date) = 2023
GROUP BY c.id, c.first_name, c.last_name
HAVING COUNT(oi.product_id) > 5;
