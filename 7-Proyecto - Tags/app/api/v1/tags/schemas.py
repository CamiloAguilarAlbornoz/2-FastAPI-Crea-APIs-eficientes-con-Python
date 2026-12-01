from typing import List, Optional

from pydantic import BaseModel, ConfigDict, Field

class TagPublic(BaseModel):
    
    id_tag: int
    tag_name: str = Field(..., min_length=2, max_length=30, description='Nombre de la etiqueta', validation_alias='name_tag',)
    model_config = ConfigDict(from_attributes = True) # Para que acepte objetos ORM

class TagQuantity(TagPublic):
    
    count: int
    model_config = ConfigDict(from_attributes = True)

class TagCreate(BaseModel):
    
    name_tag: str = Field(..., min_length=2, max_length=30, description='Nombre de la etiqueta', validation_alias='name_tag',)

class TagUpdate(BaseModel):
    
    name_tag: str = Field(..., min_length=2, max_length=30, description='Nombre de la etiqueta', validation_alias='name_tag',)