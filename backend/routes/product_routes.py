from flask import Blueprint, jsonify
from backend.services.product_service import get_all_products

product_bp = Blueprint("products", __name__)


@product_bp.route("/api/products", methods=["GET"])
def products():
    try:
        product_list = get_all_products()

        return jsonify({
            "success": True,
            "total": len(product_list),
            "products": product_list
        }), 200

    except Exception as error:
        return jsonify({
            "success": False,
            "message": "Unable to retrieve products"
        }), 500
