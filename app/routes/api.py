from flask import Blueprint, current_app, jsonify, request
from app.errors import AppError

api_bp = Blueprint("api", __name__, url_prefix="/api")

def card_service():
    return current_app.extensions["card_service"]

def card_to_json(card):
    return {
        "recipient_name": card.recipient_name,
        "message": card.message,
        "created_at": card.created_at.isoformat(),
    }

@api_bp.get("/hello")
def hello():
    return jsonify(message="hi from Flask")

@api_bp.post("/cards")
def create_card():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Invalid JSON data"), 400
    card = card_service().create_card(
        data.get("recipient_name"), data.get("message")
    )
    return jsonify(token=card.token, url=f"/c/{card.token}"), 201

@api_bp.get("/public/cards/<token>")
def get_card(token):
    card = card_service().get_card(token)
    return jsonify(card=card_to_json(card))

@api_bp.errorhandler(AppError)
def handle_app_error(err):
    return jsonify(error=err.message), err.status_code