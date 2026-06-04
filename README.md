# 🎟️ QoriTickets - Sistema de Gestión de Eventos

Plataforma backend robusta y segura para la gestión de eventos, control de aforo y emisión de tickets. Desarrollada como Proyecto Integrador final aplicando arquitectura MVC, ORM y estrictas políticas de seguridad OWASP.

## 🚀 Tecnologías Utilizadas

* **Entorno de Ejecución:** Node.js
* **Framework Web:** Express.js
* **Base de Datos:** MySQL
* **ORM:** Sequelize
* **Seguridad y Autenticación:** JSON Web Tokens (JWT), Bcrypt.js, Helmet.js, Express-Rate-Limit.

## 🛡️ Arquitectura de Seguridad (OWASP Top 10)

Este proyecto implementa defensa en profundidad mediante:

1. **Rate Limiting:** Prevención de ataques de denegación de servicio (DDoS) y fuerza bruta con límites estrictos en el *endpoint* de autenticación.
2. **Protección de Cabeceras HTTP:** Uso de Helmet.js para mitigar *Clickjacking*, *MIME-Sniffing* y ataques XSS.
3. **Autenticación Stateless:** Protección de rutas sensibles mediante tokens JWT firmados criptográficamente.
4. **Prevención de Inyección SQL:** Todas las transacciones se realizan mediante métodos seguros del ORM Sequelize, aislando la lógica de la manipulación de la base de datos.

## ⚙️ Instalación y Ejecución Local

1. Clonar el repositorio:
```bash
git clone https://github.com/TU_USUARIO/qoritickets-api.git
cd qoritickets-api

```


2. Instalar las dependencias:
```bash
npm install

```


3. Configurar las variables de entorno. Crea un archivo `.env` en la raíz con el siguiente formato:
```env
PORT=3000
JWT_SECRET=tu_secreto_aqui
DB_NAME=qoritickets_db
DB_USER=root
DB_PASS=
DB_HOST=localhost

```


4. Iniciar el servidor (la base de datos se sincronizará automáticamente):
```bash
node src/app.js

```



## 📡 Endpoints Principales (API RESTful)

### Autenticación

* `POST /api/auth/register` - Registra un nuevo usuario.
* `POST /api/auth/login` - Inicia sesión y devuelve un JWT.

### Eventos

* `GET /api/eventos` - Lista todos los eventos disponibles.
* `POST /api/eventos` - Crea un nuevo evento (Requiere Token).

### Tickets

* `POST /api/tickets/comprar` - Emite un ticket verificando capacidad del evento (Requiere Token).
* `GET /api/tickets/mis-tickets` - Muestra el historial de tickets del usuario autenticado (Requiere Token).

## 👨‍💻 Autor

* **Edgar Regalado** - *Ingeniería de Sistemas, Corporación Universitaria Americana.*