from fastapi import APIRouter, UploadFile
from app.services.file_storage import save_file as save_file_logic

router = APIRouter(prefix = '/upload', tags = ['uploads'])

MEDIA_DIR = 'app/media'

@router.post('/save')
async def save_file(file: UploadFile):
    saved = save_file_logic(file)
    return {
        'filename': saved['filename'],
        'content-type': saved['content-type'],
        'url': saved['url']
    }