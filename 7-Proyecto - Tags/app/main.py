import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.core.db import Base, engine
from app.api.v1.post.router import router as post_router
from app.api.v1.tags.router import router as tag_router
from app.api.v1.auth.router import router as auth_router
from app.api.v1.uploads.router import router as upload_router

from fastapi.middleware.cors import CORSMiddleware

MEDIA_DIR = 'app/media'

def create_app() -> FastAPI:
    app = FastAPI(title='Mini Blog')
    Base.metadata.create_all(bind = engine) # DEV => Crea las tablas en caso no existan, SOLO EN DEV
    app.include_router(auth_router, prefix = '/api/v1') # Incluye las rutas de auth en el router
    app.include_router(post_router) # Incluye las rutas de post en el router
    app.include_router(tag_router) # Incluye las rutas de tags en el router
    app.include_router(upload_router) # Incluye las rutas de subida de archivos en el router
    
    # URL para acceder a las imagenes
    os.makedirs(MEDIA_DIR, exist_ok = True) # Verifica que la carpeta exista y si no existe la crea
    app.mount('/media', StaticFiles(directory = MEDIA_DIR), name = 'media') # Monta la URL para el acceso a los archivos estáticos
    
    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            'http://localhost:5173',
        ],
        allow_credentials=True,
        allow_methods=['*'],
        allow_headers=['*'],
    )
    return app

load_dotenv() # Busca el .env
app = create_app()