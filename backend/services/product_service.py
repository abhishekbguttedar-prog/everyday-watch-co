from backend.services.db import get_db_connection


def get_all_products():
    connection = get_db_connection()

    try:
        cursor = connection.cursor()

        cursor.execute("""
            SELECT
                p.id,
                p.name,
                p.description,
                p.price,
                c.name AS category,
                i.quantity
            FROM products p
            JOIN categories c ON c.id = p.category_id
            JOIN inventory i ON i.product_id = p.id
            ORDER BY p.id;
        """)

        products = cursor.fetchall()

        result = []

        for product in products:
            result.append({
                "id": product[0],
                "name": product[1],
                "description": product[2],
                "price": float(product[3]),
                "category": product[4],
                "stock": product[5]
            })

        cursor.close()
        return result

    finally:
        connection.close()

