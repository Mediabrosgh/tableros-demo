// conexiones.js — esquema animado "conectado a tus sistemas" para cualquier dashboard (lienzo 1920x1080).
// Uso: <script src="../comun/conexiones.js"></script>
//      Conexiones.montar({ fuentes: [['GPS de los camiones','gps'], ...], centro: 'rumbo', salidas: ['Pantalla en vivo','Alertas','IA que responde'], color: '#FF5B14', tema: 'claro'|'oscuro' })
//      demo.conexiones(true|false)  (se agrega solo a window.demo)
(() => {
  const ICO = {
    gps: '<path d="M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    frio: '<path d="M12 2v20M4.9 6l14.2 12M19.1 6L4.9 18"/>',
    erp: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h4"/>',
    chat: '<path d="M21 12a8 8 0 01-11.8 7L3 21l2-6A8 8 0 1121 12z"/>',
    planilla: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>',
    sensor: '<circle cx="12" cy="12" r="3"/><path d="M5.6 5.6a9 9 0 000 12.8M18.4 5.6a9 9 0 010 12.8M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7"/>',
    llave: '<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.1-.6-.6-2.1z"/>',
    calidad: '<path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>',
    rayo: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    satelite: '<path d="M4 20l4-4M14 4l6 6-4 4-6-6zM7 11l6 6M3 10a7 7 0 007 7"/>',
    clima: '<path d="M7 18a5 5 0 110-10 6 6 0 0111 2 4 4 0 01-1 8z"/>',
    mercado: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    silo: '<path d="M6 21V8a6 6 0 0112 0v13M6 12h12M6 16h12"/>',
    banco: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/>',
    factura: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    cobro: '<path d="M12 3v18M17 7H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>',
    personas: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 100-6M22 21c0-3-2-5-5-5"/>',
    pantalla: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    alerta: '<path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 004 0"/>',
    ia: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  };
  const ic = (k, c) => /\.(svg|png)$/.test(k) ? `<img src="${k}" alt="" style="width:24px;height:24px;object-fit:contain">` : `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICO[k] || ICO.erp}</svg>`;
  window.Conexiones = {
    montar(o) {
      const L = document.getElementById('lienzo'); const oscuro = o.tema !== 'claro'; const C = o.color || '#5B4CF0';
      const fondo = oscuro ? 'rgba(10,12,18,.86)' : 'rgba(255,255,255,.93)', tx = oscuro ? '#F4F5F8' : '#14122B', mu = oscuro ? '#9AA3B2' : '#77738F', caja = oscuro ? 'rgba(255,255,255,.07)' : '#FFFFFF', borde = oscuro ? 'rgba(255,255,255,.12)' : 'rgba(20,18,43,.08)';
      const X = 410, Y = 230, W = 1100, H = 620;
      const el = document.createElement('section'); el.id = 'z-conex'; el.className = 'zona';
      el.style.cssText = `position:absolute;left:${X}px;top:${Y}px;width:${W}px;height:${H}px;border-radius:30px;background:${fondo};backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);border:1px solid ${borde};box-shadow:0 40px 90px -30px rgba(0,0,0,.6);z-index:40;opacity:0;transform:scale(.94);transition:opacity .45s,transform .55s cubic-bezier(.2,.8,.2,1);pointer-events:none;font-family:Inter,system-ui,sans-serif;color:${tx}`;
      const F = o.fuentes, S = o.salidas || ['Pantalla en vivo', 'Alertas al celular', 'IA que responde'], SI = o.salidasIco || ['pantalla', 'alerta', 'ia'];
      const fy = (i) => 120 + i * (440 / Math.max(1, F.length - 1)), sy = (i) => 180 + i * 150;
      let h = `<div style="position:absolute;left:36px;top:28px;font-size:26px;font-weight:900;letter-spacing:-.8px">Conectado a tus sistemas</div>
        <div style="position:absolute;right:36px;top:34px;font:500 13px Mono, monospace;letter-spacing:1.6px;color:${mu};text-transform:uppercase">● en tiempo real</div>
        <svg viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;width:100%;height:100%"><g id="cx-lin"></g><g id="cx-pt"></g></svg>`;
      F.forEach(([n, k], i) => { h += `<div style="position:absolute;left:36px;top:${fy(i) - 30}px;width:300px;height:60px;border-radius:18px;background:${caja};border:1px solid ${borde};display:flex;align-items:center;gap:12px;padding:0 16px;font-size:17px;font-weight:800;box-shadow:0 10px 24px -14px rgba(0,0,0,.35)"><span style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:${/\.(svg|png)$/.test(k) ? '#fff' : C + '22'}">${ic(k, C)}</span>${n}</div>`; });
      h += `<div style="position:absolute;left:${W / 2 - 120}px;top:${H / 2 - 70}px;width:240px;height:140px;border-radius:28px;background:linear-gradient(135deg,${C},${o.color2 || C});display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;box-shadow:0 30px 60px -20px ${C}99"><div style="font-size:34px;font-weight:900;letter-spacing:-1.4px">${o.centro}</div><div style="font-size:13px;font-weight:700;opacity:.85;margin-top:4px">tu dashboard</div></div>`;
      S.forEach((n, i) => { h += `<div style="position:absolute;right:36px;top:${sy(i) - 30}px;width:250px;height:60px;border-radius:18px;background:${caja};border:1px solid ${borde};display:flex;align-items:center;gap:12px;padding:0 16px;font-size:17px;font-weight:800"><span style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:${C}22">${ic(SI[i], C)}</span>${n}</div>`; });
      el.innerHTML = h; L.appendChild(el);
      const NS = 'http://www.w3.org/2000/svg', lin = el.querySelector('#cx-lin'), pts = el.querySelector('#cx-pt');
      const cxL = W / 2 - 120, cxR = W / 2 + 120, cy = H / 2;
      const rutas = [];
      const mk = (d) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', C); p.setAttribute('stroke-opacity', '.35'); p.setAttribute('stroke-width', '2'); p.setAttribute('stroke-dasharray', '3 7'); lin.appendChild(p); return p; };
      F.forEach((_, i) => { const a = [336, fy(i)], b = [cxL, cy - 40 + i * (80 / Math.max(1, F.length - 1))]; const mx = (a[0] + b[0]) / 2; rutas.push({ p: mk(`M${a[0]} ${a[1]} C ${mx} ${a[1]}, ${mx} ${b[1]}, ${b[0]} ${b[1]}`), n: 4, v: .22 + (i % 3) * .05 }); });
      S.forEach((_, i) => { const a = [cxR, cy - 30 + i * 30], b = [W - 286, sy(i)]; const mx = (a[0] + b[0]) / 2; rutas.push({ p: mk(`M${a[0]} ${a[1]} C ${mx} ${a[1]}, ${mx} ${b[1]}, ${b[0]} ${b[1]}`), n: 4, v: .26 }); });
      rutas.forEach((r, i) => { r.L = r.p.getTotalLength(); r.e = Array.from({ length: r.n }, () => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 5.5); c.setAttribute('fill', C); pts.appendChild(c); return c; }); });
      const T0 = performance.now();
      const paso = () => { const t = (performance.now() - T0) / 1000; rutas.forEach((r) => r.e.forEach((c, j) => { const f = ((t * r.v + j / r.n) % 1); const p = r.p.getPointAtLength(r.L * f); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); c.setAttribute('opacity', Math.min(1, f * 6, (1 - f) * 6)); })); requestAnimationFrame(paso); };
      requestAnimationFrame(paso);
      window.demo = window.demo || {};
      window.demo.conexiones = (on = true) => { el.style.opacity = on ? 1 : 0; el.style.transform = on ? 'scale(1)' : 'scale(.94)'; };
    },
  };
})();
