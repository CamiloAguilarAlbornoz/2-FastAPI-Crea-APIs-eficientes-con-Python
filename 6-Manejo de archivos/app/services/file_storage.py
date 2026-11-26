import os
import shutil # Da permisos para mover o copiar archivos
import uuid # Genera una cadena de texto aleatoria

from fastapi import APIRouter, File, UploadFile, HTTPException, status

router = APIRouter(prefix = '/upload', tags = ['uploads'])

MEDIA_DIR = 'app/media'
MIME_TYPE = ['image/png', 'image/jpeg']
MAX_MB = int(os.getenv('MAX_UPLOAD_MB', '10')) # Limite de tamaño de imagen
CHUNKS = 1024*1024

def ensure_path():
    os.makedirs(MEDIA_DIR, exist_ok = True) # Verifica que la carpeta exista y si no existe la crea

def save_file(file: UploadFile = File(...)) -> dict:
    if file.content_type not in MIME_TYPE:
        raise HTTPException(
            status_code = status.HTTP_400_BAD_REQUEST,
            detail = 'Solo se permiten imagenes png o jpeg'
        )
    ensure_path()
    ext = os.path.splitext(file.filename)[1] # Accede a la extensión del archivo
    filename = f'{uuid.uuid4().hex}{ext}' # Genera un nuevo nombre para el archivo de forma aleatoria junto con la extensión
    file_path = os.path.join(MEDIA_DIR, filename) # Genera un nuevo filepath para que el archivo se guarde en esa dirección
    
    with open(file_path, 'wb') as buffer: # El buffer es el nuevo archivo que se creo, con el file_path
        shutil.copyfileobj(file.file, buffer, length = CHUNKS) # Copia el archivo al buffer creado
    
    size = os.path.getsize(file_path) # Tamaño del archivo
    
    if size > MAX_MB * CHUNKS: # 1024 * 1024 se usa para evaluar el archivo por bytes
        os.remove(file_path) # Elimina el archivo
        raise HTTPException(
            status_code = status.HTTP_413_CONTENT_TOO_LARGE,
            detail = f'Archivo demasiado grande (>{MAX_MB} MB)'
        )
    return {
        'filename': filename,
        'content-type': file.content_type,
        'url': f'/media/{filename}'
    }