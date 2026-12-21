from dataclasses import dataclass
from datetime import datetime

@dataclass(frozen=True) 
class Card: 
    token: str
    recipient_name: str
    message: str
    created_at: datetime