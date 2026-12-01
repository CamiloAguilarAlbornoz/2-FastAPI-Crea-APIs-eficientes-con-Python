from typing import List

from fastapi import APIRouter, Depends, Query, status, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.api.v1.tags.repository import TagRepository
from app.api.v1.tags.schemas import TagCreate, TagPublic, TagQuantity, TagUpdate
from app.core.db import get_db
from app.core.security import get_current_user

router = APIRouter(prefix = '/tags', tags = ['tags'])

@router.get('/count', response_model = List[TagQuantity])
def count_tags_by_post(db: Session = Depends(get_db)):
    repository = TagRepository(db)
    tags = repository.get_quantity_tags()
    tags_quantity: List[TagQuantity] = []
    for tag in tags:
        count = len(tag.posts)
        if count > 0:
            tags_quantity.append(TagQuantity(count = len(tag.posts), tag_name = tag.name_tag))
    return tags_quantity

@router.get('/top')
def most_popular_tag(db: Session = Depends(get_db), user = Depends(get_current_user)):
    repository = TagRepository(db)
    row = repository.most_popular()
    if not row:
        raise HTTPException(status_code = status.HTTP_404_NOT_FOUND, detail = 'No hay tags en uso')
    return row

@router.get('')
def list_tags(
    page: int = Query(1, ge=1), # mayor a 1
    per_page: int = Query(10, ge=1, le=100), # mayor a 1 pero menor a 100
    order_by: str = Query('id', pattern = '^(id|name)$'), # ID o name
    direction: str = Query('asc', pattern = '^(asc|desc)$'), # ascendente o descendente
    search: str | None = Query(None),
    db: Session = Depends(get_db)
):
    repository = TagRepository(db)
    return repository.list_tags(
        per_page = per_page,
        page = page,
        order_by = order_by,
        direction = direction,
        search = search
    )

@router.post(
    '',
    response_model = TagPublic,
    response_description = 'Tag Creado (OK)',
    status_code = status.HTTP_201_CREATED
)
def create_tag(tag: TagCreate, db: Session = Depends(get_db), user = Depends(get_current_user)):
    repository = TagRepository(db)
    try:
        tag_created = repository.create_tag(name = tag.name_tag)
        db.commit()
        db.refresh(tag_created)
        return tag_created
    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(status_code = status.HTTP_500_INTERNAL_SERVER_ERROR, detail = 'Error al crear el tag')

@router.put(
    '/{id_tag}',
    response_model = TagPublic,
    response_description = 'Tag Actualizado (OK)',
    status_code = status.HTTP_201_CREATED
)
def update_tag(id_tag: int, tag_update: TagUpdate, db: Session = Depends(get_db), user = Depends(get_current_user)):
    repository = TagRepository(db)
    tag = repository.update(id_tag = id_tag, name_tag = tag_update.name_tag)
    if not tag:
        db.rollback()
        raise HTTPException(status_code = status.HTTP_404_NOT_FOUND, detail = 'Error al actualizar el tag')
    db.commit()
    return TagPublic.model_validate(tag)

@router.delete(
    '/{id_tag}',
    response_description = 'Tag Eliminado (OK)',
    status_code = status.HTTP_204_NO_CONTENT
)
def delete_tag(id_tag: int, db: Session = Depends(get_db), user = Depends(get_current_user)):
    repository = TagRepository(db)
    was_tag_deleted = repository.delete(id_tag)
    if not was_tag_deleted:
        db.rollback()
        raise HTTPException(status_code = status.HTTP_404_NOT_FOUND, detail = 'Error al eliminar el tag')
    db.commit()
    return None