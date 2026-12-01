from datetime import datetime, timedelta, timezone
import os
from typing import Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import jwt
from jwt.exceptions import ExpiredSignatureError, InvalidTokenError

SECRET_KEY = os.getenv('SECRET_KEY', 'change-me-in-prod') # Trae una variable de entorno llamada SECRET_KEY, si no existe ejecuta change-me-in-prod
ALGORITHM = 'HS256' # Se requiere para firmar y verificar el token donde HS significa Hash Base Message authentication code y 256 el tamaño del hash
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv('ACCESS_TOKEN_EXPIRE_MINUTES', '30')) # Minutos para que el token expire, si la variable no existe, exiprara en 30 minutos

oauth2_scheme = OAuth2PasswordBearer(tokenUrl = '/api/v1/auth/login') # Indica la ruta que el cliente debe usar para autenticarse

credentials_exc = HTTPException(
    status_code = status.HTTP_401_UNAUTHORIZED,
    detail = 'No autenticado',
    headers = {'WWW-Authenticated': 'Bearer'}
) # Error que se lanzará si se intenta acceder a rutas sin estar autenticado

# Se lanza si el token expira
def raise_expired_token():
    return HTTPException(
    status_code = status.HTTP_401_UNAUTHORIZED,
    detail = 'Token expirado',
    headers = {'WWW-Authenticated': 'Bearer'}
)
    
# Se lanza si se accede a un recurso prohibido
def rise_forbidden():
    return HTTPException(
    status_code = status.HTTP_403_FORBIDDEN,
    detail = 'No tienes permisos suficientes'
)

# Crea el acceso al token
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy() # Copia todo el diccionario a la variable to_encode
    expire = datetime.now(tz = timezone.utc) + (expires_delta or timedelta(minutes = ACCESS_TOKEN_EXPIRE_MINUTES)) # Indica el valor de la expiración del token siendo el tiempo actual + el expires_delta, si no lo envío se trabaja con ACCESS_TOKEN_EXPIRE_MINUTES
    to_encode.update({'exp': expire}) # Modifica el token agregando el tiempo de expiración
    token = jwt.encode(
        payload = to_encode,
        key = SECRET_KEY,
        algorithm = ALGORITHM
    ) # Crea el token con los datos, siendo estos el diccionario con el tiempo de expiración, el secret_key y el alogiritmo
    return token

# Decodifica el token
def decode_token(token: str) -> dict:
    playload = jwt.decode(jwt = token, key = SECRET_KEY, algorithms = [ALGORITHM])
    return playload

# Los datos del token serán los retornados en /api/v1/auth/login
async def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        playload = decode_token(token) # Convierte el token en un diccionario y lo guarda en payload
        sub: Optional[str] = playload.get('sub') # Identificador del sujeto, ya sea Email, ID, etc
        username: Optional[str] = playload.get('username') # nombre de usuario del sujeto
        if not sub or not username:
            raise credentials_exc # Lo lanzará si no se enviaron datos o si los envío erroneos
        return {
            'email': sub,
            'username': username,
            'token': token
        }
    except ExpiredSignatureError: # Se lanza cuando el token ya expiró
        raise raise_expired_token()
    except InvalidTokenError:
        raise credentials_exc