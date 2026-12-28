// entrada.js — los módulos del tablero llegan desde afuera, desenfocados, y se apoyan como vidrio (ref. Arastoo, Glassy Dashboard).
// Entrada.montar({ sel: '.zona', primero: ['z-barra'], desde: .3, paso: .12, dur: 1.15, excluir: ['z-conex'] })
//   demo.entrar()   vuelve a hacer la entrada (todos los módulos)
//   demo.salir()    los disuelve (desenfoque + fundido), queda solo el fondo
// Se apaga con ?sinentrada en la URL.
(() => {
  const ez = 'cubic-bezier(.16,1,.3,1)';
  window.Entrada = {
    montar(o = {}) {
      if (/sinentrada/.test(location.search)) return;
      const L = document.getElementById('lienzo'), W = L.offsetWidth, H = L.offsetHeight;
      const prim = new Set(o.primero || ['z-barra']), dist = o.dist || 340, paso = o.paso || .12, dur = o.dur || 1.15;
      const Z = [...L.querySelectorAll(o.sel || '.zona')].filter((z) => getComputedStyle(z).display !== 'none' && +getComputedStyle(z).opacity > .05 && !(o.excluir || ['z-conex', 'z-agenda', 'z-proximas']).includes(z.id));
      const info = Z.map((z) => {
        const x = z.offsetLeft + z.offsetWidth / 2, y = z.offsetTop + z.offsetHeight / 2;
        let dx = x - W / 2, dy = y - H / 2; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
        if (prim.has(z.id) && z.offsetWidth > W * .5) { dx = 0; dy = -1; }   // barra de arriba: baja
        return { z, dx, dy, orden: prim.has(z.id) ? -1 : Math.round(z.offsetTop / 120) * 10000 + z.offsetLeft, trans: z.style.transition };
      }).sort((a, b) => a.orden - b.orden);
      const fuera = (i, d = dist) => { const { z, dx, dy } = i;
        z.style.transition = 'none'; z.style.opacity = 0;
        z.style.transform = `translate(${dx * d}px,${dy * d}px) scale(1.08)`; z.style.filter = 'blur(26px)'; };
      const dentro = (i, ms) => setTimeout(() => { const { z } = i;
        z.style.transition = `transform ${dur}s ${ez}, filter ${dur * .75}s ${ez}, opacity ${dur * .5}s ease-out`;
        z.style.opacity = 1; z.style.transform = 'none'; z.style.filter = 'blur(0px)';
        setTimeout(() => { z.style.transition = i.trans; z.style.transform = ''; z.style.filter = ''; z.style.opacity = ''; }, dur * 1000 + 60);
      }, ms);
      const entrar = (t0 = 0) => { info.forEach((i) => fuera(i)); void L.offsetWidth; info.forEach((i, k) => dentro(i, (t0 + (k ? (o.desde ?? .3) + (k - 1) * paso : 0)) * 1000)); };
      const salir = () => info.forEach((i, k) => setTimeout(() => { const { z, dx, dy } = i;
        z.style.transition = `transform .6s ease-in, filter .5s ease-in, opacity .5s ease-in`;
        z.style.opacity = 0; z.style.filter = 'blur(22px)'; z.style.transform = `translate(${dx * 60}px,${dy * 60}px) scale(.97)`; }, k * 30));
      window.demo = window.demo || {}; window.demo.entrar = () => entrar(0); window.demo.salir = salir;
      entrar(0);
    },
  };
})();
