import * as store from '../modules/store.js?v=13e';
import { SLOTS } from '../modules/templates.js?v=13e';
import { createStage } from '../modules/stage.js?v=13e';
const stage = createStage(document.getElementById('root'));
// La salida SOLO lee /program, y solo dibuja las fuentes que el panel conoce: un gráfico viejo que quedó
// en /program con una fuente ya eliminada o cerrada no se queda en pantalla sin forma de apagarlo.
store.subscribe(s => {
  const p = {};
  for (const id in s.program) if (SLOTS[id]) p[id] = s.program[id];
  stage.apply(p);
});
store.init();
