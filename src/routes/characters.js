const express  = require('express');
const { v4: uuidv4 } = require('uuid');
const personajes = require('../store');

const router = express.Router();

// ─── Validación de stats ───────────────────────────────────────────────────────
function validarStat(val, nombre) {
  const n = Number(val);
  if (!Number.isInteger(n) || n < 1 || n > 100) {
    return `"${nombre}" debe ser un entero entre 1 y 100.`;
  }
  return null;
}

function validarPersonaje(body, parcial = false) {
  const errores = [];
  const campos = ['nombre', 'piel', 'raza'];
  const stats  = ['fuerza', 'agilidad', 'magia', 'conocimiento'];

  if (!parcial) {
    campos.forEach(c => {
      if (!body[c] || typeof body[c] !== 'string' || body[c].trim() === '') {
        errores.push(`"${c}" es requerido y debe ser texto.`);
      }
    });
    stats.forEach(s => {
      if (body[s] === undefined) {
        errores.push(`"${s}" es requerido.`);
      } else {
        const err = validarStat(body[s], s);
        if (err) errores.push(err);
      }
    });
  } else {
    campos.forEach(c => {
      if (body[c] !== undefined && (typeof body[c] !== 'string' || body[c].trim() === '')) {
        errores.push(`"${c}" debe ser texto no vacío.`);
      }
    });
    stats.forEach(s => {
      if (body[s] !== undefined) {
        const err = validarStat(body[s], s);
        if (err) errores.push(err);
      }
    });
  }

  return errores;
}

// ─── GET /api/characters — Listar todos ───────────────────────────────────────
router.get('/', (req, res) => {
  res.json({
    total: personajes.length,
    personajes,
  });
});

// ─── GET /api/characters/:id — Consultar por ID ───────────────────────────────
router.get('/:id', (req, res) => {
  const personaje = personajes.find(p => p.id === req.params.id);
  if (!personaje) {
    return res.status(404).json({ error: 'Personaje no encontrado.' });
  }
  res.json(personaje);
});

// ─── POST /api/characters — Crear personaje ───────────────────────────────────
router.post('/', (req, res) => {
  const errores = validarPersonaje(req.body);
  if (errores.length) {
    return res.status(400).json({ error: 'Datos inválidos.', detalles: errores });
  }

  const nuevo = {
    id:           uuidv4(),
    nombre:       req.body.nombre.trim(),
    piel:         req.body.piel.trim(),
    raza:         req.body.raza.trim(),
    fuerza:       Number(req.body.fuerza),
    agilidad:     Number(req.body.agilidad),
    magia:        Number(req.body.magia),
    conocimiento: Number(req.body.conocimiento),
    creadoEn:     new Date().toISOString(),
  };

  personajes.push(nuevo);
  res.status(201).json(nuevo);
});

// ─── PUT /api/characters/:id — Actualizar personaje ──────────────────────────
router.put('/:id', (req, res) => {
  const idx = personajes.findIndex(p => p.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Personaje no encontrado.' });
  }

  const errores = validarPersonaje(req.body, true);
  if (errores.length) {
    return res.status(400).json({ error: 'Datos inválidos.', detalles: errores });
  }

  const actual = personajes[idx];
  const actualizado = {
    ...actual,
    nombre:       req.body.nombre       !== undefined ? req.body.nombre.trim()        : actual.nombre,
    piel:         req.body.piel         !== undefined ? req.body.piel.trim()          : actual.piel,
    raza:         req.body.raza         !== undefined ? req.body.raza.trim()          : actual.raza,
    fuerza:       req.body.fuerza       !== undefined ? Number(req.body.fuerza)       : actual.fuerza,
    agilidad:     req.body.agilidad     !== undefined ? Number(req.body.agilidad)     : actual.agilidad,
    magia:        req.body.magia        !== undefined ? Number(req.body.magia)        : actual.magia,
    conocimiento: req.body.conocimiento !== undefined ? Number(req.body.conocimiento) : actual.conocimiento,
  };

  personajes[idx] = actualizado;
  res.json(actualizado);
});

// ─── DELETE /api/characters/:id — Eliminar personaje ─────────────────────────
router.delete('/:id', (req, res) => {
  const idx = personajes.findIndex(p => p.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Personaje no encontrado.' });
  }
  personajes.splice(idx, 1);
  res.status(204).send();
});

module.exports = router;
