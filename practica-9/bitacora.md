# Práctica 9 · Sesión agéntica documentada

**Ingeniería de Software II · 14 de diciembre de 2026**  
**Rama prevista** `feature/practica-9`

## Objetivo

Comprobar si una función de JavaScript puede validar un rango de cuantías antes de buscar demandas. El ejemplo se inspira en Repremerc y se ejecuta de forma independiente, sin consultar datos de clientes.

## Prompts y contexto

**Prompt enviado a ChatGPT**

> ayudame con un problema de los filtros de Repremerc que ya se había discutido en el proyecto ya que no me esta tomando valores máximos ni minimos.

**Prompts propuestos para reproducir y ampliar la sesión**

1. «Escribí una función que valide dos montos opcionales en lempiras. ¿Qué pasa si el mínimo es 0.01 y el máximo es 0?»
2. «Probá la función con campos vacíos, montos negativos y texto mezclado con números. Mostrame cuáles fallan antes de corregirla».
3. «Compará las dos versiones y explicá qué entrada válida podría quedar fuera por el formato elegido».

## Qué propuso la IA

La primera versión aceptaba el rango si alguno de los límites se evaluaba como falso. Cuando ambos tenían valor, usaba `parseFloat` para compararlos. Al ejecutar las pruebas fallaron 6 de 11 casos. La segunda versión separó la conversión a centavos de la comparación del rango.

## Crítica del diff

El [diff de la sesión](revision.diff) compara las dos versiones locales de [cuantias.mjs](cuantias.mjs). Las líneas con signo menos muestran la propuesta inicial.

1. **El cero cambia el resultado de la búsqueda.** Con `!maximo`, el número 0 se trataba como un campo vacío. Eso permitía buscar desde L 0.01 hasta L 0, un rango imposible. La comparación explícita con `null` conserva el cero y permite que dos límites iguales sean válidos.
2. **Una conversión parcial puede ocultar un error de escritura.** Con `parseFloat`, el texto `12abc` se convertía en 12 y pasaba si el máximo era 20. Validar la cadena completa evita que el usuario consulte un monto distinto del que escribió. El costo es que ahora se exige el punto decimal. Conviene indicar ese formato junto al campo.
3. **Un campo vacío no justifica saltarse la otra validación.** El rango con mínimo −1 y máximo vacío se aceptaba de inmediato. La nueva versión revisa ambos valores antes de admitir un límite ausente. El orden de esas condiciones importa porque invertirlas volvería a introducir el error.
4. **La respuesta todavía es poco informativa.** Tanto `12abc` como un rango de 20 a 10 devuelven `false`. Para el formulario sería útil distinguir un error de formato de un rango invertido. Así se podría señalar el campo que necesita corrección.

## Evidencia de las pruebas

Desde la raíz del repositorio, con Node.js 24, ejecutar

```bash
node --test practica-9/cuantias.test.mjs
```

|Versión|Pruebas aprobadas|Fallidas|
|-|-:|-:|
|Inicial|5|6|
|Corregida|11|0|

Los otros tres fallos fueron los espacios en blanco, el máximo infinito y el monto con tres decimales. Las [pruebas unitarias](cuantias.test.mjs) cubren la función aislada. Queda por comprobar cómo entrega los valores un formulario real.

## Reflexión

El caso que mejor muestra el riesgo de aceptar la primera propuesta es el máximo cero. Una prueba con 10 y 20 pasaba en ambas versiones. Bastó usar un centavo como mínimo y cero como máximo para demostrar que la condición inicial ignoraba un límite válido.

