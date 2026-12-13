import * as store from '../modules/store.js?v=14';
import { SLOTS } from '../modules/templates.js?v=14';
import { createStage } from '../modules/stage.js?v=14';
const stage = createStage(document.getElementById('root'));
// Página de esta salida: sin parámetro = GENERAL (página 1); `?page=2` = solo las fuentes asignadas a la página 2.
const PAGE = Math.max(1, Math.round(+new URLSearchParams(location.search).get('page')) || 1);
// La salida SOLO lee /program, y solo dibuja las fuentes que el panel conoce y que pertenecen a su página: un gráfico viejo que quedó
// en /program con una fuente ya eliminada o cerrada no se queda en pantalla sin forma de apagarlo.
store.subscribe(s => {
  const p = {};
  for (const id in s.program) if (SLOTS[id] && store.onPage(id, PAGE)) p[id] = s.program[id];
  stage.apply(p);
});
store.init();
