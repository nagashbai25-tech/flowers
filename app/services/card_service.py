import secrets
from datetime import datetime, timezone
from app.errors import validError, notfoundErrror
from app.models import Card

class CardService: 
    def __init__(self, repository): 
        self._repository = repository

    def create_card(slef, recipient_name, message):
        name = str(recipient_name or "").strip()
        text = str(message or "").strip()

        if name == "" or text == "":
            return notfoundErrror

        if len(name) > 50 or len(text) > 300: 
            return validError
        
        card = Card( 
            token=secrets.token_urlsafe(16),
            recipient_name=name, 
            message=text,
            created_at=datetime.now(timezone.utc), 
        )
        slef._repository.add(card)
        return card 
    def get_card(self, token):
        card = self._repository.get_by_token(token)
        if card is None:
            raise notfoundErrror("Card not found")
        return card