const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { sequelize } = require('./models');
const apiRoutes = require('./routes/api');
require('dotenv').config();

const app = express();

// 1. Seguridad OWASP (Headers)
app.use(helmet()); 
app.use(cors());
app.use(express.json());

// 2. Rate Limiting General
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Demasiadas peticiones'
});
app.use('/api/', limiter); // [cite: 825, 828, 829, 830, 831]

// 3. Rate Limiting Específico para Login
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: 'Demasiados intentos de login'
});
app.use('/api/auth/login', loginLimiter); // [cite: 834, 835, 836, 837]

// 4. Rutas
app.use('/api', apiRoutes);

// 5. Base de Datos y Servidor
sequelize.sync({ force: false }).then(() => {
    console.log('✅ Base de datos QoriTickets conectada.');
    app.listen(process.env.PORT || 3000, () => {
        console.log(`🚀 QoriTickets API corriendo en el puerto ${process.env.PORT || 3000}`);
    });
});