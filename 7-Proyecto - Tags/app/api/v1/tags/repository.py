from typing import List, Optional

from sqlalchemy import func, select
from sqlalchemy.orm import joinedload, Session
from app.api.v1.tags.schemas import TagPublic
from app.models import TagORM
from app.models import post_tags
from app.models.post import PostORM
from app.services.pagination import paginated_query

class TagRepository:
    
    def __init__(self, db: Session):
        self.db = db
    
    def get(self, id_tag: int) -> TagORM:
        tag_finded = select(TagORM).where(id_tag == TagORM.id_tag)
        return self.db.execute(tag_finded).scalar_one_or_none()
    
    def list_tags(
        self,
        search: Optional[str],
        order_by: str = 'id',
        direction: str = 'asc',
        page: int = 1,
        per_page: int = 10
    ):
        query = select(TagORM)
        if search:
            query = query.where(func.lower(TagORM.name_tag).ilike(f'%{search.lower()}%'))
        allow_order = {
            'id': TagORM.id_tag,
            'name': func.lower(TagORM.name_tag)
        }
        result = paginated_query(
            db = self.db,
            model = TagORM,
            base_query = query,
            page = page,
            per_page = per_page,
            order_by = order_by,
            direction = direction,
            allow_order = allow_order
        )
        result['items'] = [TagPublic.model_validate(item) for item in result['items']]
        return result
    
    def get_quantity_tags(self) -> List[TagORM]:
        count_tags = (
            select(TagORM)
            .options(
                joinedload(TagORM.posts)
            )
            .order_by(TagORM.name_tag)
        )
        return self.db.execute(count_tags).scalars().unique().all()
    
    def create_tag(self, name: str):
        normalize = name.strip().lower()
        tag_obj = self.db.execute(
                        select(TagORM).where(func.lower(TagORM.name_tag) == normalize)
                    ).scalar_one_or_none()
        if tag_obj: return tag_obj
        tag_obj = TagORM(name_tag = name)
        self.db.add(tag_obj)
        self.db.flush()
        return tag_obj
    
    def update(self, id_tag: int, name_tag: str) -> TagORM:
        tag = self.get(id_tag)
        if not tag:
            return None
        tag.name_tag = name_tag.strip().lower() if name_tag is not None else tag.name_tag
        self.db.add(tag)
        self.db.flush()
        self.db.refresh(tag)
        return tag
    
    def delete(self, id_tag: int) -> bool:
        tag = self.get(id_tag)
        if not tag:
            return False
        self.db.delete(tag)
        return True
    
    def most_popular(self):
        consult = (
            select(
                TagORM.id_tag.label('id'),
                TagORM.name_tag.label('name'),
                func.count(PostORM.id_post).label('count')
            )
            .join(post_tags, post_tags.c.if_tag_fk == TagORM.id_tag)
            .join(PostORM, PostORM.id_post == post_tags.c.id_post_fk)
            .group_by(TagORM.id_tag, TagORM.name_tag)
            .order_by(func.count(PostORM.id_post).desc(), func.lower(TagORM.name_tag))
            .limit(1) # Solo trae el primero
        )
        row = self.db.execute(consult).mappings().first() # Mappings convierte el resultado en un diccionario
        return dict(row) if row else None