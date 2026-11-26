# INSTRUCCIONES PARA LEVANTAR EL PROYECTO #######################################################################

1) Levantar un entorno virtual. [python -m venv venv] o [py -3.13 -m venv venv]
2) Acceder al entorno virtual.  [.\venv\Scripts\activate]
3) Instalar FastAPI.            [pip install "fastapi[standard]"]
5) Ejecutar un .py con fastapi. [fastapi dev .\app\main.py] o [uvicorn main:app --reload]
4) Salir del entorno virtual.   [.\venv\Scripts\deactivate]

# COMO TRABAJAR CON JWT

1) Instalar PyJWT. [pip install PyJWT]