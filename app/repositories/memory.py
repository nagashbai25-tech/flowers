class MemeoryCrad:
    def __init__(self):
        self._cards={}

    def add(self, card): 
        self._cards[card.token] = card

    def get_by_token(self, token):
        return self._cards.get(token)
    