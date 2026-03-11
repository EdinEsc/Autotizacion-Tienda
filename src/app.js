const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const netlifyRoutes = require('./routes/netlify');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/netlify', netlifyRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    mensaje: '🛒 Backend Tienda Online - API funcionando',
    version: '1.0.0',
    rutas: [
      'POST /api/netlify/crear-sitio',
      'POST /api/netlify/configurar-env',
      'POST /api/netlify/deploy',
      'POST /api/netlify/crear-tienda-completa',
    ],
  });
});

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Manejo de errores globales
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor', detalle: err.message });
});

module.exports = app;
