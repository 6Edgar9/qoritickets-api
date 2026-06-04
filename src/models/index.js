const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false
});

// Modelo Usuario [cite: 776]
const Usuario = sequelize.define('Usuario', {
    nombre: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password_hash: { type: DataTypes.STRING, allowNull: false },
    rol: { type: DataTypes.ENUM('cliente', 'admin'), defaultValue: 'cliente' }
});

// Modelo Evento [cite: 777]
const Evento = sequelize.define('Evento', {
    nombre: { type: DataTypes.STRING, allowNull: false },
    descripcion: { type: DataTypes.TEXT },
    fecha: { type: DataTypes.DATE, allowNull: false },
    lugar: { type: DataTypes.STRING, allowNull: false },
    capacidad: { type: DataTypes.INTEGER, allowNull: false },
    precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
});

// Modelo Ticket [cite: 778]
const Ticket = sequelize.define('Ticket', {
    codigo_unico: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4 },
    estado: { type: DataTypes.ENUM('reservado', 'pagado', 'cancelado'), defaultValue: 'reservado' }
});

// Relaciones
Usuario.hasMany(Ticket, { foreignKey: 'usuario_id' });
Ticket.belongsTo(Usuario, { foreignKey: 'usuario_id' });

Evento.hasMany(Ticket, { foreignKey: 'evento_id' });
Ticket.belongsTo(Evento, { foreignKey: 'evento_id' });

module.exports = { sequelize, Usuario, Evento, Ticket };