// Cada límite se expresa en lempiras. null indica que se omitió el límite.
function aCentavos(valor) {
  if (valor == null) return null;
  if (typeof valor !== 'number' && typeof valor !== 'string') return NaN;
  const texto = String(valor).trim();
  if (texto === '') return null;
  if (!/^\d+(\.\d{1,2})?$/.test(texto)) return NaN;

  const [enteros, fraccion = ''] = texto.split('.');
  const centavos = Number(enteros + fraccion.padEnd(2, '0'));
  return Number.isSafeInteger(centavos) ? centavos : NaN;
}

export function rangoValido(minimo, maximo) {
  const desde = aCentavos(minimo);
  const hasta = aCentavos(maximo);
  if (Number.isNaN(desde) || Number.isNaN(hasta)) return false;
  return desde === null || hasta === null || desde <= hasta;
}
