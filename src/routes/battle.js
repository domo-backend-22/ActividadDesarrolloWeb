const express        = require('express');
const personajes     = require('../store');
const { simularBatalla } = require('../engine/battleEngine');

const router = express.Router();

// ─── POST /api/battle — Simular batalla entre dos personajes ─────────────────
router.post('/', (req, res) => {
  const { id1, id2 } = req.body;

  if (!id1 || !id2) {
    return res.status(400).json({ error: 'Se requieren los campos "id1" e "id2".' });
  }

  if (id1 === id2) {
    return res.status(400).json({ error: 'Los dos personajes deben ser distintos.' });
  }

  const p1 = personajes.find(p => p.id === id1);
  const p2 = personajes.find(p => p.id === id2);

  if (!p1) return res.status(404).json({ error: `Personaje con id1 "${id1}" no encontrado.` });
  if (!p2) return res.status(404).json({ error: `Personaje con id2 "${id2}" no encontrado.` });

  const resultado = simularBatalla(p1, p2);

  res.json({
    batalla: resultado,
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
