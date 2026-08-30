# 🚀 Backend API — Node.js + Express + TypeORM + JWT

API REST desarrollada con **Node.js** y **Express**, utilizando **TypeORM** para la gestión de Usuarios y productos, **JWT (JSON Web Token)** para la autenticación y autorización de usuarios.

Este proyecto está diseñado siguiendo una arquitectura organizada por responsabilidades, facilitando su mantenimiento, escalabilidad y integración con aplicaciones frontend React.

---

## 📋 Tecnologías utilizadas

| Tecnología     | Uso                                          |
| -------------- | -------------------------------------------- |
| **Node.js**    | Entorno de ejecución de JavaScript           |
| **Express.js** | Framework para construcción de la API REST   |
| **TypeORM**    | ORM para interacción con la base de datos    |
| **JWT**        | Autenticación y autorización mediante tokens |
| **bcrypt**     | Hash y validación segura de contraseñas      |
| **JavaScript** | Tipado estático y desarrollo estructurado    |
| **dotenv**     | Gestión de variables de entorno              |
| **MySQL**      | Sistema gestor de base de datos              |
| **Git**        | Control de versiones                         |
| **npm**        | Gestión de dependencias                      |

---

# 📌 Requisitos

Antes de ejecutar el proyecto localmente, asegúrate de tener instalado:

* **Node.js** `>= 24`
* **npm** `>= 11`
* **MySQL** `>= 10`
* **Git**

Puedes verificar las versiones instaladas con:

```bash
node --version
npm --version
git --version
```

---

# 📥 Instalación

## 1. Clonar el repositorio

```bash
git clone https://github.com/AdilsonCuevas/Backend_GestorProducts.git
```

Ingresar al directorio:

```bash
cd Backend_GestorProducts
```

---

## 2. Instalar dependencias

Ejecutar:

```bash
npm install
```

Esto instalará todas las dependencias definidas en `package.json`.

---

# ⚙️ Configuración de variables de entorno

Actualiza archivo `.env.example` en la raíz del proyecto y renombralo como `.env`:

```env
PORT=3000

NODE_ENV=development

DB_HOST=****
DB_PORT=****
DB_USERNAME=***
DB_PASSWORD=***
DB_DATABASE=***

JWT_SECRET=una_clave_secreta_segura
JWT_EXPIRES_IN=1d
```

### Descripción de las variables

| Variable         | Descripción                            | Ejemplo       |
| ---------------- | -------------------------------------- | ------------- |
| `PORT`           | Puerto donde se ejecutará la API       | `3000`        |
| `NODE_ENV`       | Entorno de ejecución                   | `development` |
| `DB_HOST`        | Host de MySQL                          | `localhost`   |
| `DB_PORT`        | Puerto de MySQL                        | `3306`        |
| `DB_USERNAME`    | Usuario de MySQL                       | `root`    |
| `DB_PASSWORD`    | Contraseña de MySQL                    | `********`    |
| `DB_DATABASE`    | Nombre de la base de datos             | `my_api`      |
| `JWT_SECRET`     | Clave utilizada para firmar los tokens | `********`    |
| `JWT_EXPIRES_IN` | Tiempo de expiración del token         | `1d`          |

> ⚠️ **Importante:** El archivo `.env` no debe subirse al repositorio. Debe estar incluido en `.gitignore`.

Ejemplo:

```gitignore
node_modules/
.env
dist/
coverage/
```

---
# 🔄 TypeORM

TypeORM es utilizado como ORM para administrar la comunicación entre la aplicación y PostgreSQL.

La configuración de la conexión debe utilizar las variables definidas en `.env`.

Ejemplo conceptual:

```javascript
import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: ["src/entities/**/*.ts"],
  migrations: ["src/migrations/**/*.ts"],
});
```

---

# 🔐 Autenticación con JWT

La API utiliza **JSON Web Token (JWT)** para autenticar a los usuarios.

El flujo general es:

```text
Cliente
   │
   │ Login
   ▼
POST /api/auth/login
   │
   ▼
Validación de usuario
   │
   ▼
Generación JWT
   │
   ▼
Token
   │
   ▼
Cliente
   │
   │ Authorization: Bearer <token>
   ▼
Endpoint protegido
   │
   ▼
JWT Middleware
   │
   ▼
Controlador
```

El cliente debe enviar el token mediante el header:

```http
Authorization: Bearer <TOKEN>
```

Ejemplo:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

---

# 🔑 Contraseñas

Las contraseñas no deben almacenarse directamente en la base de datos.

Se utiliza `bcrypt` para generar un hash:

```typescript
const hashedPassword = await bcrypt.hash(password, 10);
```

Para validar una contraseña:

```typescript
const validPassword = await bcrypt.compare(
  password,
  user.password
);
```

De esta manera, la contraseña original no se almacena directamente.

---

# 📂 Estructura del proyecto

Una estructura recomendada para el proyecto es:

```text
src/
├── config/
│   └── database.ts
│
├── controllers/
│   ├── auth.controller.ts
│   └── user.controller.ts
│
├── entities/
│   ├── User.ts
│   └── ...
│
├── middlewares/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
│
├── repositories/
│   └── ...
│
├── routes/
│   ├── auth.routes.ts
│   └── user.routes.ts
│
├── services/
│   ├── auth.service.ts
│   └── user.service.ts
│
├── app.ts
└── server.ts

.env
.env.example
.gitignore
package.json
tsconfig.json
README.md
```

### Responsabilidad de cada capa

**Controllers**

Gestionan las solicitudes HTTP y las respuestas.

```text
Request → Controller → Response
```

**Services**

Contienen la lógica de negocio de la aplicación.

**Repositories**

Gestionan el acceso y las operaciones sobre la base de datos.

**Entities**

Representan las tablas/modelos de la base de datos mediante TypeORM.

**Middlewares**

Permiten ejecutar lógica antes de llegar al controlador, por ejemplo:

* Validación de JWT
* Manejo de errores
* Validación de solicitudes

**Routes**

Definen los endpoints disponibles de la API.

---

# ▶️ Ejecución en local

Una vez configurado PostgreSQL y `.env`, iniciar el proyecto:

```bash
npm run dev
```

La API estará disponible normalmente en:

```text
http://localhost:3000
```

Si el proyecto utiliza otro puerto, este será definido mediante la variable:

```env
PORT=3000
```

---
---

# 🔌 Endpoints principales

Ejemplo de endpoints disponibles:

### Autenticación

```http
POST /api/auth/register
POST /api/auth/login
```

### Usuarios

```http
POST   /api/auth/login
POST   /api/auth/registro
GET    /api/public/productos
GET    /api/auth/categorias/:id
POST   /api/auth/categorias/create
PUT    /api/auth/categorias/:id
DELETE /api/auth/categorias/:id
GET    /api/auth/producto/:id
POST   /api/auth/producto/create
PUT    /api/auth/producto/:id
DELETE /api/auth/producto/:id
```

Los endpoints protegidos requieren:

```http
Authorization: Bearer <TOKEN>
```

---

# 🔒 Seguridad

Para mantener una configuración segura:

* No almacenar contraseñas en texto plano.
* Utilizar `bcrypt` para el hash de contraseñas.
* Mantener `JWT_SECRET` únicamente en variables de entorno.
* No subir `.env` a Git.
* Validar los datos recibidos por la API.
* Utilizar HTTPS en ambientes productivos.
* Configurar correctamente CORS.
* Mantener actualizadas las dependencias.

---

## 📄 Licencia

Este proyecto está disponible bajo la licencia definida por el propietario del repositorio.
