// menu.js — recorrido del menú con cursor (para videos). Lienzo 1920x1080.
// Uso: <script src="../comun/menu.js"></script>  Menu.montar({ items: '.nav span', clase: 'on' })
//      demo.menu(paso_s = .5, desde = 1)   recorre las opciones una por una; demo.menu(0) vuelve a la primera.
(() => {
  window.Menu = {
    montar(o) {
      const L = document.getElementById('lienzo'), clase = o.clase || 'on';
      const cur = document.createElement('div'); cur.id = 'm-cursor';
      cur.innerHTML = '<svg width="44" height="54" viewBox="0 0 22 27"><path d="M2 1.5v20.5l5.3-5 3.4 8 3.6-1.5-3.4-7.8h7.3z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
      cur.style.cssText = 'position:absolute;left:0;top:0;z-index:90;pointer-events:none;opacity:0;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45));transition:transform .42s cubic-bezier(.3,.8,.25,1),opacity .3s';
      const anillo = document.createElement('div');
      anillo.style.cssText = 'position:absolute;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;border:3px solid rgba(255,255,255,.9);z-index:89;pointer-events:none;opacity:0;transform:scale(.4)';
      L.appendChild(anillo); L.appendChild(cur);
      const items = () => [...L.querySelectorAll(o.items)];
      const pos = (el) => { const r = el.getBoundingClientRect(), lr = L.getBoundingClientRect(), s = lr.width / L.offsetWidth; return [(r.x - lr.x + r.width * .55) / s, (r.y - lr.y + r.height * .62) / s]; };
      const ir = (el) => { const [x, y] = pos(el); cur.style.opacity = 1; cur.style.transform = `translate(${x}px,${y}px)`; };
      const clic = (el) => {
        const [x, y] = pos(el); anillo.style.transition = 'none'; anillo.style.left = x + 'px'; anillo.style.top = y + 'px'; anillo.style.opacity = 1; anillo.style.transform = 'scale(.4)';
        requestAnimationFrame(() => { anillo.style.transition = 'transform .45s ease-out,opacity .45s ease-out'; anillo.style.transform = 'scale(1.5)'; anillo.style.opacity = 0; });
        items().forEach((i) => i.classList.toggle(clase, i === el));
      };
      window.demo = window.demo || {};
      window.demo.menu = (paso = .5, desde = 1) => {
        const I = items(); if (!paso) { clic(I[0]); cur.style.opacity = 0; return; }
        I.slice(desde).forEach((el, k) => { setTimeout(() => ir(el), k * paso * 1000); setTimeout(() => clic(el), k * paso * 1000 + 380); });
        setTimeout(() => (cur.style.opacity = 0), (I.length - desde) * paso * 1000 + 900);
      };
    },
  };
})();
