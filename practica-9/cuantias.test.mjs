import test from 'node:test';
import assert from 'node:assert/strict';
import { rangoValido } from './cuantias.mjs';

for (const [caso, min, max, esperado] of [
  ['rango ascendente', '10', '20', true],
  ['límites iguales', 0, 0, true],
  ['rango invertido', 20, 10, false],
  ['máximo cero con mínimo positivo', 0.01, 0, false],
  ['sin límites', null, undefined, true],
  ['espacios en el mínimo', '  ', '5', true],
  ['texto después del monto', '12abc', '20', false],
  ['mínimo negativo sin máximo', -1, '', false],
  ['máximo infinito', 1, Infinity, false],
  ['monto con tres decimales', '1.234', '5', false],
  ['un centavo sin máximo', '0.01', null, true]
]) {
  test(caso, () => assert.equal(rangoValido(min, max), esperado));
}
