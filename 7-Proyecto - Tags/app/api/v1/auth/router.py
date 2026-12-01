from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm

from app.api.v1.auth.schemas import CheckAuth, Token, UserPublic
from app.core.security import create_access_token, get_current_user


FAKE_USERS = {
    "camilo.aguilar@gmail.com": {
        "email": "camilo.aguilar@gmail.com",
        "username": "Camilo Aguilar",
        "password": "123456"
    },
    "camilo.albornoz02@gmail.com":  {
        "email": "camilo.albornoz02@gmail.com",
        "username": "Camilo Aguilar",
        "password": "123456"
    },
}

router = APIRouter(prefix = '/auth', tags = ['auth'])

@router.post('/login', response_model = Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()): # Se encarga de validar los datos
    user = FAKE_USERS.get(form_data.username)
    if not user or user['password'] != form_data.password:
        raise HTTPException(status_code = status.HTTP_401_UNAUTHORIZED, detail = 'Credenciales Invalidas')
    token = create_access_token(
        data = {
            'sub': user['email'],
            'username': user['username']
        },
        expires_delta = timedelta(minutes = 30)
    )
    return {
        'access_token': token,
        'token_type': 'bearer'
    }


@router.get('/me', response_model = UserPublic)
async def read_me(current = Depends(get_current_user)): # Ayuda a la autenticación, limitando a la ruta a que tenga un token, o sea si el token es valido la ruta funciona
    return {
        'email': current['email'],
        'username': current['username']
    }

@router.get('/check_authn', response_model = CheckAuth)
async def check_auth(current = Depends(get_current_user)):
    return {
        'email': current['email'],
        'username': current['username'],
        'access_token': current['token'],
        'token_type': 'bearer'
    }