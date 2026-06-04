const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario, Evento, Ticket } = require('../models');

// --- MIDDLEWARE DE AUTENTICACIÓN JWT --- [cite: 773, 788]
const auth = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Acceso denegado' });
    try {
        req.usuario = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        res.status(401).json({ error: 'Token inválido' });
    }
};

// --- ENDPOINTS AUTH --- [cite: 780]
router.post('/auth/register', async (req, res) => {
    const { nombre, email, password } = req.body;
    const password_hash = await bcrypt.hash(password, 10);
    const user = await Usuario.create({ nombre, email, password_hash });
    res.status(201).json({ mensaje: 'Usuario registrado', id: user.id });
});

router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await Usuario.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    const token = jwt.sign({ id: user.id, rol: user.rol }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.json({ token });
});

// --- ENDPOINTS EVENTOS --- [cite: 781]
router.post('/eventos', auth, async (req, res) => {
    // Solo admins deberían crear eventos (simplificado para el ejercicio)
    const evento = await Evento.create(req.body);
    res.status(201).json(evento);
});

router.get('/eventos', async (req, res) => {
    const eventos = await Evento.findAll();
    res.json(eventos);
});

// --- ENDPOINTS TICKETS --- [cite: 782, 783]
router.post('/tickets/comprar', auth, async (req, res) => {
    const { evento_id } = req.body;
    const evento = await Evento.findByPk(evento_id);
    
    if (!evento) return res.status(404).json({ error: 'Evento no encontrado' });
    
    // Verificar capacidad
    const ticketsVendidos = await Ticket.count({ where: { evento_id, estado: 'pagado' } });
    if (ticketsVendidos >= evento.capacidad) return res.status(400).json({ error: 'Evento agotado' });

    const ticket = await Ticket.create({
        usuario_id: req.usuario.id,
        evento_id,
        estado: 'pagado' // Compra directa
    });
    res.status(201).json({ mensaje: 'Ticket comprado con éxito', ticket });
});

router.get('/tickets/mis-tickets', auth, async (req, res) => {
    const tickets = await Ticket.findAll({
        where: { usuario_id: req.usuario.id },
        include: [{ model: Evento, attributes: ['nombre', 'fecha', 'lugar'] }]
    });
    res.json(tickets);
});

module.exports = router;