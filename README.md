# 🛒 Backend Tienda Online

Backend REST API para tienda online construido con **Express.js**.

## 🚀 Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno
cp .env.example .env

# 3. Iniciar en modo desarrollo
npm run dev

# 4. Iniciar en producción
npm start
```

El servidor corre en: `http://localhost:3000`

---

## 📦 Estructura del Proyecto

```
backend-tienda-online/
├── server.js              # Punto de entrada
├── src/
│   ├── app.js             # Configuración de Express
│   ├── routes/            # Definición de rutas
│   ├── controllers/       # Lógica de negocio
│   └── models/            # Datos / base de datos
├── .env.example
└── package.json
```

---

## 📋 Endpoints de la API

### Productos
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/productos` | Listar todos |
| GET | `/api/productos?buscar=camiseta` | Buscar por nombre |
| GET | `/api/productos?categoria=1` | Filtrar por categoría |
| GET | `/api/productos/:id` | Obtener uno |
| POST | `/api/productos` | Crear producto |
| PUT | `/api/productos/:id` | Actualizar producto |
| DELETE | `/api/productos/:id` | Eliminar producto |

**Crear producto (body):**
```json
{
  "nombre": "Camiseta Roja",
  "precio": 29.99,
  "stock": 50,
  "categoriaId": 1,
  "descripcion": "Camiseta de algodón"
}
```

### Usuarios
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/usuarios/registro` | Registrar usuario |
| POST | `/api/usuarios/login` | Iniciar sesión |
| GET | `/api/usuarios` | Listar usuarios |
| GET | `/api/usuarios/:id` | Obtener usuario |

### Pedidos
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/pedidos` | Listar pedidos |
| GET | `/api/pedidos?usuarioId=1` | Pedidos de un usuario |
| GET | `/api/pedidos/:id` | Obtener pedido |
| POST | `/api/pedidos` | Crear pedido |
| PATCH | `/api/pedidos/:id/estado` | Cambiar estado |

**Crear pedido (body):**
```json
{
  "usuarioId": 1,
  "items": [
    { "productoId": 1, "nombre": "Camiseta", "precio": 25.99, "cantidad": 2 }
  ],
  "direccionEnvio": "Calle 123, Lima"
}
```

### Categorías
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/categorias` | Listar categorías |
| POST | `/api/categorias` | Crear categoría |
| DELETE | `/api/categorias/:id` | Eliminar categoría |

---

## 🔧 Próximos pasos sugeridos

- [ ] Conectar a base de datos (MongoDB o PostgreSQL)
- [ ] Agregar autenticación con JWT
- [ ] Agregar subida de imágenes
- [ ] Agregar validación con `express-validator`
- [ ] Implementar paginación
