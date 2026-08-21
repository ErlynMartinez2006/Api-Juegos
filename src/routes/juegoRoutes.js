const express = require('express');
const router = express.Router();

const {
  getJuegos,
  getJuegoPorNombre,
  crearJuego,
  actualizarJuego,
  eliminarJuego,
  existeJuego,
} = require('../controllers/juegoController');

router.get('/', getJuegos);
router.get('/existe/:nombre', existeJuego); // consumido por api-resenas
router.get('/:nombre', getJuegoPorNombre);
router.post('/', crearJuego);
router.put('/:nombre', actualizarJuego);
router.delete('/:nombre', eliminarJuego);

module.exports = router;
