const { v4: uuidv4 } = require('uuid');

// ─── In-memory store ──────────────────────────────────────────────────────────
const personajes = [
  {
    id: uuidv4(),
    nombre: 'Aldric el Devastador',
    piel: 'bronceada',
    raza: 'Humano',
    fuerza: 90,
    agilidad: 55,
    magia: 30,
    conocimiento: 45,
    creadoEn: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    nombre: 'Sylvara Lunasombra',
    piel: 'pálida',
    raza: 'Elfa',
    fuerza: 40,
    agilidad: 85,
    magia: 95,
    conocimiento: 70,
    creadoEn: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    nombre: 'Borgath Piedrahierro',
    piel: 'gris oscura',
    raza: 'Enano',
    fuerza: 80,
    agilidad: 35,
    magia: 20,
    conocimiento: 88,
    creadoEn: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    nombre: 'Zyx el Sin Nombre',
    piel: 'verdosa',
    raza: 'Goblin',
    fuerza: 50,
    agilidad: 92,
    magia: 60,
    conocimiento: 55,
    creadoEn: new Date().toISOString(),
  },
];

module.exports = personajes;
