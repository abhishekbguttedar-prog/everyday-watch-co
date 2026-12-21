import jwt
from datetime import datetime, timedelta, timezone
from backend.config import Config
from backend.services.auth_service import login_user
from flask import Blueprint, request, jsonify
from backend.services.auth_service import register_user

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/api/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    full_name = data.get("full_name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not full_name or not email or not password:
        return jsonify({
            "success": False,
            "message": "Full name, email and password are required"
        }), 400

    if len(password) < 8:
        return jsonify({
            "success": False,
            "message": "Password must contain at least 8 characters"
        }), 400

    try:
        user = register_user(
            full_name=full_name,
            email=email,
            password=password,
            phone=data.get("phone"),
            address=data.get("address")
        )

        return jsonify({
            "success": True,
            "message": "Registration successful",
            "user": user
        }), 201

    except ValueError as error:
        return jsonify({
            "success": False,
            "message": str(error)
        }), 409

    except Exception:
        return jsonify({
            "success": False,
            "message": "Registration failed"
        }), 500
@auth_bp.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "success": False,
            "message": "Email and password are required"
        }), 400

    user = login_user(email, password)

    if not user:
        return jsonify({
            "success": False,
            "message": "Invalid email or password"
        }), 401

    token = jwt.encode({
        "user_id": user["id"],
        "role": user["role"],
        "exp": datetime.now(timezone.utc) + timedelta(hours=2)
    }, Config.JWT_SECRET, algorithm="HS256")

    return jsonify({
        "success": True,
        "message": "Login successful",
        "token": token,
        "user": user
    }), 200
