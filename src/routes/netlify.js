const express = require('express');
const router = express.Router();
const {
  crearSitio,
  configurarEnv,
  ejecutarDeploy,
  crearTiendaCompleta,
} = require('../controllers/netlifyController');

// Paso 1 — Crear sitio en Netlify
router.post('/crear-sitio', crearSitio);

// Paso 2 — Configurar variables de entorno
router.post('/configurar-env', configurarEnv);

// Paso 3 — Ejecutar deploy
router.post('/deploy', ejecutarDeploy);

// Flujo completo (los 3 pasos en uno)
router.post('/crear-tienda-completa', crearTiendaCompleta);

module.exports = router;
