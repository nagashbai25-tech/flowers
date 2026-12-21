from flask import Blueprint, current_app, render_template
from app.errors import notfoundErrror

pages_bp = Blueprint("pages", __name__)

@pages_bp.get("/")
def index():
    return render_template("index.html")

@pages_bp.get("/new")
def new_card_page():
    return render_template("new.html")

@pages_bp.get("/c/<token>")
def card_page(token):
    current_app.extensions["card_service"].get_card(token)   # NotFoundError, если нет
    return render_template("card.html", token=token)
