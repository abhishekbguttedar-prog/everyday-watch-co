from flask import Flask, jsonify
from flask_cors import CORS
from backend.routes.product_routes import product_bp
from backend.routes.auth_routes import auth_bp

app = Flask(__name__)

CORS(app)

app.register_blueprint(product_bp)
app.register_blueprint(auth_bp)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Welcome to Everyday Watch Co. API",
        "status": "running"
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "application": "Everyday Watch Co."
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False, use_reloader=False)
