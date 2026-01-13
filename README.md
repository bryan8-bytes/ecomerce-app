# Ecommerce App (Laravel + Inertia + React)

Instrucciones para poner en marcha localmente este proyecto.

Requisitos:
- PHP ^8.1
- Composer
- Node.js + npm

Pasos rápidos:

1. Instalar dependencias PHP:

```bash
composer install
```

2. Copiar `.env` o ajustarlo (ya existe `.env` para desarrollo con SQLite). Generar clave:

```bash
php artisan key:generate
```

3. Crear base de datos (SQLite ya creada en `database/database.sqlite`) y ejecutar migraciones + seeders:

```bash
php artisan migrate --seed
```

4. Instalar dependencias JS y compilar assets:

```bash
npm install
npm run build    # producción
# o para desarrollo con HMR
npm run dev
```

5. Crear enlace público para storage (ya creado):

```bash
php artisan storage:link
```

6. Iniciar servidor de desarrollo:

```bash
php artisan serve --host=127.0.0.1 --port=8000
```

Usuarios de prueba:
- admin@admin.com / password123  (rol: admin)
- client@client.com / password123 (rol: client)

Rutas principales:
- `/login` → Iniciar sesión (redirige a `/admin/dashboard` o `/client/dashboard` según rol)

Notas:
- La app viene configurada para SQLite en desarrollo. Si quieres usar MySQL, actualiza `.env` con credenciales y cambia `DB_CONNECTION`.
- Si necesitas que haga commits o cambios adicionales, dímelo.
# E-commerce App

Aplicación de comercio electrónico moderna construida con Laravel, Inertia.js, React, Vite, TailwindCSS y MySQL.

## Características

- **Autenticación segura** con hash de contraseñas
- **Sistema de roles**: Admin y Cliente
- **Dashboard de Admin**: 
  - CRUD completo de productos
  - Búsqueda de productos
  - Gestión de inventario
- **Dashboard de Cliente**:
  - Búsqueda de productos
  - Agregar productos al carrito
  - Eliminar productos del carrito
- **Diseño moderno** con animaciones usando Framer Motion
- **Responsive** y optimizado para móviles

## Requisitos

- PHP >= 8.1
- Composer
- Node.js >= 18
- MySQL >= 8.0
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
cd ecomerce-app
```

2. Instalar dependencias de PHP:
```bash
composer install
```

3. Instalar dependencias de Node.js:
```bash
npm install
```

4. Configurar el archivo `.env`:
```bash
cp .env.example .env
php artisan key:generate
```

5. Configurar la base de datos en `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=ecommerce_db
DB_USERNAME=root
DB_PASSWORD=tu_contraseña
```

6. Crear la base de datos:
```bash
mysql -u root -p
CREATE DATABASE ecommerce_db;
```

7. Ejecutar migraciones y seeders:
```bash
php artisan migrate --seed
```

8. Crear el enlace simbólico para el almacenamiento:
```bash
php artisan storage:link
```

9. Compilar assets para desarrollo:
```bash
npm run dev
```

En otra terminal, iniciar el servidor Laravel:
```bash
php artisan serve
```

## Usuarios por defecto

Después de ejecutar los seeders, puedes usar estas credenciales:

### Admin
- Email: `admin@admin.com`
- Contraseña: `password123`

### Cliente
- Email: `client@client.com`
- Contraseña: `password123`

## Estructura del Proyecto

```
ecomerce-app/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Admin/
│   │   │   ├── Client/
│   │   │   └── AuthController.php
│   │   └── Middleware/
│   └── Models/
├── database/
│   ├── migrations/
│   └── seeders/
├── resources/
│   ├── js/
│   │   └── Pages/
│   │       ├── Admin/
│   │       ├── Client/
│   │       └── Auth/
│   └── views/
└── routes/
```

## Comandos Útiles

- Compilar assets para producción: `npm run build`
- Ejecutar migraciones: `php artisan migrate`
- Ejecutar seeders: `php artisan db:seed`
- Limpiar caché: `php artisan cache:clear`

## Seguridad

- Las contraseñas se hashean usando bcrypt
- Middleware de autenticación en todas las rutas protegidas
- Middleware de roles para separar acceso de Admin y Cliente
- Validación de datos en formularios
- Protección CSRF en todas las rutas

## Licencia

MIT
