// atajos.js — atajos de teclado para grabar los tableros en vivo (formato "pantalla grabada con el celular").
// C conexiones · M recorrido del menú · S simulador · P pregunta a la IA · N modo noche · L oculta/muestra las etiquetas de demo · F pantalla completa · ? ayuda
(() => {
  const d = () => window.demo || {};
  let con = false, limpio = false;
  const st = document.createElement('style');
  st.textContent = 'body.limpio .demo,body.limpio .pie,body.limpio .ej{display:none!important}#atajos-ayuda{position:fixed;right:24px;bottom:24px;z-index:9999;background:rgba(10,14,22,.92);color:#fff;font:600 15px/1.7 Inter,system-ui,sans-serif;padding:18px 22px;border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity .25s}#atajos-ayuda.ver{opacity:1}#atajos-ayuda b{display:inline-block;min-width:26px;color:#7CC4FF}';
  document.head.appendChild(st);
  const T = [['C', 'conexiones', 'conexiones'], ['M', 'menu', 'recorrido del menú'], ['S', 'simular', 'simulador'], ['P', 'preguntar', 'pregunta a la IA'], ['N', 'noche', 'modo noche'], ['T', 'tocar', 'tocar la alerta'], ['E', 'entrar', 'módulos que entran'], ['X', 'salir', 'módulos que se van'], ['G', 'ganar', 'cerrar una venta'], ['A', 'lead', 'entra un lead'], ['B', 'mover', 'mover presupuesto'], ['K', 'excluir', 'excluir búsquedas'], ['V', 'vaso', 'tomar un vaso de agua'], ['R', 'rueda', 'rueda del bienestar']];
  const ay = document.createElement('div'); ay.id = 'atajos-ayuda';
  addEventListener('DOMContentLoaded', () => {
    ay.innerHTML = T.filter((x) => d()[x[1]]).map((x) => `<b>${x[0]}</b>${x[2]}`).concat(['<b>L</b>ocultar etiquetas de demo', '<b>F</b>pantalla completa', '<b>?</b>esta ayuda']).join('<br>');
    document.body.appendChild(ay);
    if (/limpio/.test(location.search)) { limpio = true; document.body.classList.add('limpio'); }
  });
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase(), D = d();
    if (k === 'c' && D.conexiones) D.conexiones((con = !con));
    else if (k === 'm' && D.menu) D.menu(.5, 1);
    else if (k === 's' && D.simular) D.simular();
    else if (k === 'p' && D.preguntar) { const r = document.getElementById('resp'); r && r.classList.contains('ver') ? D.cerrar() : D.preguntar(); }
    else if (k === 'n' && D.noche) D.noche();
    else if (k === 't' && D.tocar) D.tocar();
    else if (k === 'e' && D.entrar) D.entrar();
    else if (k === 'x' && D.salir) D.salir();
    else if (k === 'g' && D.ganar) D.ganar();
    else if (k === 'a' && D.lead) D.lead();
    else if (k === 'b' && D.mover) D.mover();
    else if (k === 'k' && D.excluir) D.excluir();
    else if (k === 'v' && D.vaso) D.vaso();
    else if (k === 'r' && D.rueda) D.rueda();
    else if (k === 'l') document.body.classList.toggle('limpio', (limpio = !limpio));
    else if (k === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    else if (k === '?' || k === 'h') ay.classList.toggle('ver');
  });
})();
