# API de Juegos

Componente 1 del proyecto final: API REST de juegos construida con Node.js, Express y Sequelize sobre PostgreSQL.

## Estructura

```
api-juegos/
├── dockerfile
├── docker-compose.yml
├── .gitignore
├── .env.example
├── .env
├── package.json
├── package-lock.json
├── .github/
│   └── workflows/
│       └── ci.yml
└── src/
    ├── app.js
    ├── config/
    │   └── database.js
    ├── controllers/
    │   └── juegoController.js
    ├── models/
    │   └── Juego.js
    └── routes/
        └── juegoRoutes.js
```

## Opción A: correr con Docker (recomendado)

```bash
docker compose up --build
```

Esto levanta la API en `http://localhost:3001` y una base PostgreSQL en el contenedor `db-juegos`. La tabla `juegos` se crea sola al iniciar.

## Opción B: correr local sin Docker

```bash
npm install
cp .env.example .env
# editar .env con los datos de tu PostgreSQL local
npm run dev
```

## Modelo: Juego

| Campo            | Tipo         | Reglas                                   |
|-------------------|--------------|-------------------------------------------|
| id                | INTEGER      | autoincremental, PK                       |
| nombre            | STRING(120)  | obligatorio, único (identificador natural)|
| genero            | STRING(60)   | obligatorio                               |
| plataforma        | STRING(60)   | obligatorio                               |
| anioLanzamiento   | INTEGER      | obligatorio, entre 1970 y 2100            |
| precio            | DECIMAL(10,2)| obligatorio, no negativo                  |

## Endpoints

| Método | Ruta                          | Descripción                                  |
|--------|-------------------------------|-----------------------------------------------|
| GET    | /api/juegos                   | Lista todos los juegos                        |
| GET    | /api/juegos/:nombre           | Obtiene un juego por nombre                   |
| GET    | /api/juegos/existe/:nombre    | Valida si existe (usado por api-resenas)      |
| POST   | /api/juegos                   | Crea un juego                                 |
| PUT    | /api/juegos/:nombre           | Actualiza un juego                            |
| DELETE | /api/juegos/:nombre           | Elimina un juego                              |

### Ejemplo body para POST/PUT

```json
{
  "nombre": "The Legend of Zelda: Tears of the Kingdom",
  "genero": "Aventura",
  "plataforma": "Nintendo Switch",
  "anioLanzamiento": 2023,
  "precio": 69.99
}
```

## Nota para integración

Esta API es consumida por `api-resenas` (Componente 3) a través del endpoint `GET /api/juegos/existe/:nombre`, para validar que un juego exista antes de registrar una reseña.
