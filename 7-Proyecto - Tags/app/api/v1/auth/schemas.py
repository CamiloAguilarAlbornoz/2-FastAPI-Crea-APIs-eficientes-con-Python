from pydantic import BaseModel, ConfigDict

class Token(BaseModel):
    
    access_token: str # Token de acceso
    token_type: str = 'bearer' # Tipo del token

class TokenData(BaseModel):
    
    sub: str
    username: str

class UserPublic(BaseModel):
    
    email: str
    username: str
    model_config = ConfigDict(from_attributes = True) # Para que reciba valores de un ORM

class CheckAuth(Token):
    
    email: str
    username: str