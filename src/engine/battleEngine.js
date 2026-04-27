/**
 * Battle Engine
 *
 * Fórmula de puntaje base:
 *   score = (fuerza × 1.5) + (agilidad × 1.0) + (magia × 1.2) + (conocimiento × 0.8)
 *
 * Modificadores:
 *   - Agilidad > 60  → bonus de evasión: +15 % sobre el score de agilidad
 *   - Magia   > 70  → ataque especial:  +20 % sobre el score de magia
 *   - Conocimiento > 60 → bonus estratégico: +10 % sobre la suma total
 */

function calcularPuntaje(p) {
  let danioFisico     = p.fuerza       * 1.5;
  let puntajeAgilidad = p.agilidad     * 1.0;
  let poderMagico     = p.magia        * 1.2;
  let bonusEstrategia = p.conocimiento * 0.8;

  // Modificador: evasión
  let bonusEvasion = 0;
  if (p.agilidad > 60) {
    bonusEvasion = puntajeAgilidad * 0.15;
    puntajeAgilidad += bonusEvasion;
  }

  // Modificador: ataque especial de magia
  let bonusMagia = 0;
  if (p.magia > 70) {
    bonusMagia = poderMagico * 0.20;
    poderMagico += bonusMagia;
  }

  let subtotal = danioFisico + puntajeAgilidad + poderMagico + bonusEstrategia;

  // Modificador: bonus estratégico global
  let bonusGlobal = 0;
  if (p.conocimiento > 60) {
    bonusGlobal = subtotal * 0.10;
    subtotal   += bonusGlobal;
  }

  return {
    total: parseFloat(subtotal.toFixed(2)),
    desglose: {
      danio_fisico:      parseFloat(danioFisico.toFixed(2)),
      evasion:           parseFloat(puntajeAgilidad.toFixed(2)),
      poder_magico:      parseFloat(poderMagico.toFixed(2)),
      bonus_estrategia:  parseFloat(bonusEstrategia.toFixed(2)),
      bonus_evasion:     parseFloat(bonusEvasion.toFixed(2)),
      bonus_magia:       parseFloat(bonusMagia.toFixed(2)),
      bonus_global:      parseFloat(bonusGlobal.toFixed(2)),
    },
  };
}

function simularBatalla(p1, p2) {
  const resultado1 = calcularPuntaje(p1);
  const resultado2 = calcularPuntaje(p2);

  const empate  = resultado1.total === resultado2.total;
  const ganador = empate ? null : (resultado1.total > resultado2.total ? p1 : p2);
  const perdedor = empate ? null : (ganador === p1 ? p2 : p1);

  const resumen = empate
    ? `¡Empate épico! ${p1.nombre} y ${p2.nombre} alcanzaron el mismo poder de combate (${resultado1.total} pts).`
    : `${ganador.nombre} (${ganador.raza}) venció a ${perdedor.nombre} con un puntaje de ${Math.max(resultado1.total, resultado2.total).toFixed(2)} pts frente a ${Math.min(resultado1.total, resultado2.total).toFixed(2)} pts. La diferencia de ${(Math.abs(resultado1.total - resultado2.total)).toFixed(2)} puntos fue decisiva.`;

  return {
    ganador: empate ? 'Empate' : { id: ganador.id, nombre: ganador.nombre, raza: ganador.raza },
    perdedor: empate ? 'Empate' : { id: perdedor.id, nombre: perdedor.nombre, raza: perdedor.raza },
    empate,
    participantes: {
      [p1.nombre]: {
        id: p1.id,
        puntaje_total: resultado1.total,
        desglose: resultado1.desglose,
        stats: { fuerza: p1.fuerza, agilidad: p1.agilidad, magia: p1.magia, conocimiento: p1.conocimiento },
      },
      [p2.nombre]: {
        id: p2.id,
        puntaje_total: resultado2.total,
        desglose: resultado2.desglose,
        stats: { fuerza: p2.fuerza, agilidad: p2.agilidad, magia: p2.magia, conocimiento: p2.conocimiento },
      },
    },
    resumen,
  };
}

module.exports = { simularBatalla };
