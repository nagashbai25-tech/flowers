from flask import Flask, abort
from app.config import Config
from app.errors import AppError
from app.repositories.memory import MemeoryCrad
from app.services.card_service import CardService
from app.routes.api import api_bp
from app.routes.pages import pages_bp

def create_app(config_object=Config):
    app = Flask(__name__)
    app.config.from_object(config_object)

    repository = MemeoryCrad()
    app.extensions["card_service"] = CardService(repository)

    app.register_blueprint(api_bp)
    app.register_blueprint(pages_bp)

    @app.errorhandler(AppError)
    def handle_page_error(err):
        abort(err.status_code)      

    return app