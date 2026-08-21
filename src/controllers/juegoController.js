const Juego = require('../models/Juego');
const { Op } = require('sequelize');

// Validación de campos obligatorios (antes vivía en middlewares/validarJuego.js)
const validarCamposJuego = (body) => {
  const { nombre, genero, plataforma, anioLanzamiento, precio } = body;
  const faltantes = [];
  if (!nombre) faltantes.push('nombre');
  if (!genero) faltantes.push('genero');
  if (!plataforma) faltantes.push('plataforma');
  if (anioLanzamiento === undefined) faltantes.push('anioLanzamiento');
  if (precio === undefined) faltantes.push('precio');
  return faltantes;
};

// GET /api/juegos
const getJuegos = async (req, res) => {
  try {
    const juegos = await Juego.findAll({ order: [['id', 'ASC']] });
    return res.status(200).json({ ok: true, data: juegos });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al obtener los juegos', error: error.message });
  }
};

// GET /api/juegos/:nombre  -> búsqueda por identificador natural
const getJuegoPorNombre = async (req, res) => {
  try {
    const { nombre } = req.params;
    const juego = await Juego.findOne({
      where: { nombre: { [Op.iLike]: nombre } },
    });

    if (!juego) {
      return res.status(404).json({ ok: false, mensaje: `No se encontró el juego '${nombre}'` });
    }

    return res.status(200).json({ ok: true, data: juego });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al buscar el juego', error: error.message });
  }
};

// POST /api/juegos
const crearJuego = async (req, res) => {
  try {
    const faltantes = validarCamposJuego(req.body);
    if (faltantes.length > 0) {
      return res.status(400).json({
        ok: false,
        mensaje: `Faltan campos obligatorios: ${faltantes.join(', ')}`,
      });
    }

    const { nombre, genero, plataforma, anioLanzamiento, precio } = req.body;

    const nuevoJuego = await Juego.create({ nombre, genero, plataforma, anioLanzamiento, precio });
    return res.status(201).json({ ok: true, mensaje: 'Juego creado correctamente', data: nuevoJuego });
  } catch (error) {
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ ok: false, mensaje: error.errors.map(e => e.message).join(', ') });
    }
    return res.status(500).json({ ok: false, mensaje: 'Error al crear el juego', error: error.message });
  }
};

// PUT /api/juegos/:nombre
const actualizarJuego = async (req, res) => {
  try {
    const { nombre } = req.params;
    const juego = await Juego.findOne({ where: { nombre: { [Op.iLike]: nombre } } });

    if (!juego) {
      return res.status(404).json({ ok: false, mensaje: `No se encontró el juego '${nombre}'` });
    }

    await juego.update(req.body);
    return res.status(200).json({ ok: true, mensaje: 'Juego actualizado correctamente', data: juego });
  } catch (error) {
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ ok: false, mensaje: error.errors.map(e => e.message).join(', ') });
    }
    return res.status(500).json({ ok: false, mensaje: 'Error al actualizar el juego', error: error.message });
  }
};

// DELETE /api/juegos/:nombre
const eliminarJuego = async (req, res) => {
  try {
    const { nombre } = req.params;
    const juego = await Juego.findOne({ where: { nombre: { [Op.iLike]: nombre } } });

    if (!juego) {
      return res.status(404).json({ ok: false, mensaje: `No se encontró el juego '${nombre}'` });
    }

    await juego.destroy();
    return res.status(200).json({ ok: true, mensaje: 'Juego eliminado correctamente' });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al eliminar el juego', error: error.message });
  }
};

// GET /api/juegos/existe/:nombre -> usado por api-resenas para validar
const existeJuego = async (req, res) => {
  try {
    const { nombre } = req.params;
    const juego = await Juego.findOne({ where: { nombre: { [Op.iLike]: nombre } } });
    return res.status(200).json({ ok: true, existe: !!juego, data: juego || null });
  } catch (error) {
    return res.status(500).json({ ok: false, mensaje: 'Error al validar el juego', error: error.message });
  }
};

module.exports = {
  getJuegos,
  getJuegoPorNombre,
  crearJuego,
  actualizarJuego,
  eliminarJuego,
  existeJuego,
};
