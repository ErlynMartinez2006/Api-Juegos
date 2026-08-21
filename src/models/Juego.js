const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Juego = sequelize.define('Juego', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING(120),
    allowNull: false,
    unique: {
      msg: 'Ya existe un juego registrado con ese nombre',
    },
    validate: {
      notEmpty: { msg: 'El nombre del juego no puede estar vacío' },
      len: {
        args: [2, 120],
        msg: 'El nombre debe tener entre 2 y 120 caracteres',
      },
    },
  },
  genero: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El género es obligatorio' },
    },
  },
  plataforma: {
    type: DataTypes.STRING(60),
    allowNull: false,
    validate: {
      notEmpty: { msg: 'La plataforma es obligatoria' },
    },
  },
  anioLanzamiento: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'anio_lanzamiento',
    validate: {
      min: { args: [1970], msg: 'El año de lanzamiento no es válido' },
      max: { args: [2100], msg: 'El año de lanzamiento no es válido' },
    },
  },
  precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: { args: [0], msg: 'El precio no puede ser negativo' },
    },
  },
}, {
  tableName: 'juegos',
  timestamps: true,
});

module.exports = Juego;
