/**
 * Simulates dice roll
 * @param {string} notation e.g. "3d6"
 * @returns {{rolls:number[], total:number}}
 */
export function rollDice(notation) {
  const match = notation.match(/^(\d+)d(\d+)$/);
  if (!match) throw new Error("Invalid format");

  const count = Number(match[1]);
  const sides = Number(match[2]);

  if (count <= 0 || sides <= 0) throw new Error("Invalid dice");

  const rolls = Array.from({ length: count }, () =>
    Math.floor(Math.random() * sides) + 1
  );

  const total = rolls.reduce((sum, r) => sum + r, 0);

  return { rolls, total };
}