import bcrypt
import psycopg2

from backend.services.db import get_db_connection


def register_user(full_name, email, password, phone=None, address=None):

    password_hash = bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    connection = get_db_connection()

    try:
        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO users
            (full_name, email, password_hash, phone, address)
            VALUES (%s, %s, %s, %s, %s)
            RETURNING id, full_name, email, role;
        """, (
            full_name,
            email.strip().lower(),
            password_hash,
            phone,
            address
        ))

        user = cursor.fetchone()
        connection.commit()
        cursor.close()

        return {
            "id": user[0],
            "full_name": user[1],
            "email": user[2],
            "role": user[3]
        }

    except psycopg2.errors.UniqueViolation:
        connection.rollback()
        raise ValueError("Email already registered")

    finally:
        connection.close()

def login_user(email, password):
    connection = get_db_connection()

    try:
        cursor = connection.cursor()

        cursor.execute("""
            SELECT id, full_name, email, password_hash, role
            FROM users
            WHERE LOWER(email) = LOWER(%s);
        """, (email.strip(),))

        user = cursor.fetchone()
        cursor.close()

        if not user:
            return None

        password_valid = bcrypt.checkpw(
            password.encode("utf-8"),
            user[3].encode("utf-8")
        )

        if not password_valid:
            return None

        return {
            "id": user[0],
            "full_name": user[1],
            "email": user[2],
            "role": user[4]
        }

    finally:
        connection.close()
