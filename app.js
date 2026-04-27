const express      = require('express');
const characters   = require('./src/routes/characters');
const battle       = require('./src/routes/battle');

const app = express();

// ─── Middlewares ───────────────────────────────────────────────────────────────
app.use(express.json());

// ─── Rutas ────────────────────────────────────────────────────────────────────
app.use('/api/characters', characters);
app.use('/api/battle',     battle);

// ─── Root ─────────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    proyecto: 'RPG API REST',
    version: '1.0.0',
    endpoints: {
      personajes: {
        'GET    /api/characters':      'Listar todos los personajes',
        'GET    /api/characters/:id':  'Consultar personaje por ID',
        'POST   /api/characters':      'Crear nuevo personaje',
        'PUT    /api/characters/:id':  'Actualizar personaje',
        'DELETE /api/characters/:id':  'Eliminar personaje',
      },
      batallas: {
        'POST   /api/battle': 'Simular batalla entre dos personajes (body: { id1, id2 })',
      },
    },
  });
});

// ─── 404 ─────────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Ruta "${req.method} ${req.path}" no encontrada.` });
});

module.exports = app;
