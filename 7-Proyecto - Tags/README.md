# INSTRUCCIONES PARA LEVANTAR EL PROYECTO #######################################################################

1) Levantar un entorno virtual. [python -m venv venv] o [py -3.13 -m venv venv]
2) Acceder al entorno virtual.  [.\venv\Scripts\activate]
3) Instalar FastAPI.            [pip install "fastapi[standard]"]
5) Ejecutar un .py con fastapi. [fastapi dev .\app\main.py] o [uvicorn main:app --reload]
4) Salir del entorno virtual.   [.\venv\Scripts\deactivate]

#### METODOS HTTP ##################################################################################################

# GET
Solicita la recuperación de un recurso específico, solo recupera datos.

# POST
Envía una entidad a un recurso específico, causando a menudo un cambio en el estado o efectos secundarios en el servidor.

# PUT
Reemplaza todas las representaciones actuales del recurso de destino con la carga util de la petición

# DELETE
Borra un recurso específico

# PATCH
Es utilizado para aplicar modificaciones parciales a un recurso

#### HTTP STATUS CODE ##############################################################################################

## 2xx Success ###################################

# 200 Success/OK
Todo salio bien

# 201 Created
Se creó un nuevo recurso

# 202 Accepted
Se aceptó la petición pero no se procesó

## 3xx Redirection ###############################

# 301 Permanent Redirection
El recurso al que se quiere acceder se movio de forma permanente

# 302 Temporary Redirection
El recurso al que se quiere acceder no es accesible

# 303 Not Modified
El recurso no se modificó

## 4xx Client Error ##############################

# 401 Unauthorized Error
Indica que el cliente no tiene autorización para acceder al recurso

# 403 Forbidden
Indica que aunque haya autenticación, hay partes del recurso a las que no hay acceso para el cliente

# 404 Not Found
Indica que el recurso no está presente, ya sea porque no se creó o no está disponible

## 5xx Server Error ##############################

# 501 Not Implemented
Indica que el servidor no soporta la funcionalidad

# 502 Bad Gateway
Indica que el servidor recibio una respuesta invalida de otro servidor

# 503 Service Unavaliable
Indica que el servicio no está disponible, podría ser una sobrecarga o que está en mantenimiento el servidor

#### PETICIONES POST, PUT, DELETE, PATCH  ##########################################################################

# Por CURL
curl -X POST http://127.0.0.1:8000/posts - H "Content-Type: application/json" -d "{'title': 'Enviado desde CURL', 'content': 'Petición POST ejecutada desde CURL'}"

#### DOCUMENTACIÓN AUTOMÁTICA  #####################################################################################

# Swagger
http://127.0.0.1:8000/docs

# Redoc
http://127.0.0.1:8000/redoc

# INSTRUCCIONES PARA LEVANTAR EL PROYECTO #######################################################################

#### Que es Pydantic
Es una librería de Python que permite definir y validar datos usando clases. Solo definimos y Pydantic se encarga de validarlos, transformarlos y darnos objetos listos para usar

#### Porque lo usa FastAPI
1) Por validación automática, lo cual es validación de tipos, como string, int, etc.
2) Ayuda para la documentación automática
3) Ayuda a la conversión de datos
4) Seguridad y consistencia de la información
5) Esta diseñado para trabajar con tipado estático

#### Pydantic 1 vs Pydantic 2
Pydantic 1 está hecho para proyectos antiguos o librerías que aún no se migran al 100% a Pydantic 2, Pydantic 2 es una versión mucho más actualizada y con soporte mucho más amplio que el de Pydantic 1, Pydantic 1 se realizó con python y Pydantic 2 se generó con Pydantic core, el cual se implementó con rust y se conecta con Python con bindings. El consumo de memoria de Pydantic 2 es muchisimo menor que el de Pydantic 1, además que es más veloz

# BASES DE DATOS RELACIONALES CON FAST API #######################################################################

1) Instalar SQLAlchemy, util para el ORM de SQL.                   [pip install "sqlalchemy"]
2) Instalar driver para conectar las bases de datos a PostgreSQL.  [pip install "psycopg[binary]"]
3) Las tablas se representan con clases que representen los modelos en la base de datos

# COMO VER LA BASE DE DATOS EN EL CONTENEDOR DE DOCKER

1) Crea el contenedor y la base de datos en Docker.              [docker-compose up -d]
2) Ingresa a psql en el contenedor e ingresa a la base de datos. [psql -U camilodb_owner -d deviblog]
3) Para listar los usuarios y sus privilegios                    [\du]
4) Para listar las bases de datos                                [\l]
5) Para listar las tablas de la base de datos                    [\dt]

# COMO TRABAJAR CON JWT

1) Instalar PyJWT. [pip install PyJWT]

# INSTRUCCIONES PARA CARGAR ARCHIVOS ###############################################################################

# Bytes

Se carga todo en la memoria RAM, no implica que fastAPI guarde el archivo de forma permanentemente en la memoria RAM, es útil para archivos pequeños. Si bien su interfaz es simple, al cargar todo en la memoria RAM implica que si se procesa archivos grandes el rendimiento será menor, tampoco cuenta con lectura por partes

# Upload File

Se usa para archivos medianos y grandes, guarda directo en disco, la lectura puede ser por chunks

# Chunk

Al dividir un archivo grande se hace menor uso de memoria y permite calcular hashes, mostrar progreso y subir a disco o S3 por partes