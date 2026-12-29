// camara.js — ayudas del modo recorrido (?tour), compartidas por todos los dashboards.
// Regla: nunca animar filter ni opacity sobre #cam (los vidrios con backdrop-filter titilan). El fundido y el desenfoque van en capas propias, por encima.
window.Camara = {
  capa(id, css) { let d = document.getElementById(id); if (!d) { d = document.createElement('div'); d.id = id; d.style.cssText = 'position:fixed;inset:0;pointer-events:none;' + css; document.body.appendChild(d); } return d; },
  tapar(color) { Camara.capa('velo', `z-index:900;background:${color}`); },
  destapar(ms = 900) { const v = document.getElementById('velo'); if (v) v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, easing: 'ease-out', fill: 'forwards' }).onfinish = () => v.remove(); },
  desenfocar(px, ms) { if (px < 1) return; const b = Camara.capa('vblur', 'z-index:800;display:none'), a = (n) => ({ backdropFilter: `blur(${n}px)`, webkitBackdropFilter: `blur(${n}px)` }); b.style.display = 'block'; b.animate([a(0), { ...a(px), offset: .45 }, a(0)], { duration: ms, easing: 'cubic-bezier(.7,0,.2,1)' }).onfinish = () => { b.style.display = 'none'; }; },
  // espera fotos y tipografías antes de arrancar (máximo 8 s)
  listo() { return Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => {})).concat(document.fonts.ready)), new Promise((r) => setTimeout(r, 8000))]).then(() => new Promise((r) => setTimeout(r, 250))); },
};
