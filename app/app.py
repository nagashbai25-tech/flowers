from flask import Flask, render_template, request, jsonify, abort
import secrets 
from datetime import datetime, timezone 
cards = {}

app = Flask(__name__)
@app.get("/")
def index():
    return render_template("index.html")

@app.get("/api/hello")
def hello():
    return jsonify(message="hi from Flask")

@app.post("/api/cards")
def create_cards():
    data = request.get_json(silent= True)
    if not isinstance(data, dict):
        return jsonify(error="Invalid JSON data"), 400
    name = str(data.get("recipient_name", "")).strip()
    message = str(data.get("message", "")).strip()
    if name == "" or message == "":
        return jsonify(error="Missing recipient_name or message"), 400
    if len(name) > 30 or len(message) > 200:

        return jsonify(error="recipient_name or message too long"), 400
    token = secrets.token_urlsafe(16)
    

    cards[token] = {
        "recipient_name": name,
        "message": message,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    return jsonify(token=token, url=f"/c/{token}"), 201


@app.get("/api/public/cards/<token>")
def get_cards(token):
    card = cards.get(token)
    if card is None: 
        return jsonify(error="card not found"), 404
    return jsonify(card=card)

@app.get("/new")
def new_card_page(): 
    return render_template("new.html")


@app.get("/c/<token>")
def card_page(token):
    if token not in cards: 
        abort(404)
    return render_template("card.html", token=token)
