'use strict';
// ===== CUENTA: correo y contraseña, partidos jugados y estadísticas, para todos los juegos =====
// Lo cargan la portada (index.html) y los juegos, siempre desde aquí: en la web, /super-slop-games/comun/cuenta.js. Sin CFG.url no hace nada.
// Las cuentas viven en comun/servidor/ (Cloudflare), porque GitHub Pages no guarda datos. La contraseña no sale del navegador: se manda una llave derivada de ella.
// La sesión no caduca: se queda en este navegador hasta pulsar «Cerrar sesión».
globalThis.Cuenta = (() => {
  const CFG = { url: 'https://super-slop-cuentas.javism1d.workers.dev' }; // dirección del servidor, sin barra final
  const SES = 'slop_cuenta', COLA = 'slop_cola', lee = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, pon = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch { } };
  let yendo = null;

  const pide = async (que, d, ses = lee(SES)?.sesion) => {
    let r, x; try { r = await fetch(CFG.url + que, { method: d ? 'POST' : 'GET', headers: { ...d && { 'Content-Type': 'application/json' }, ...ses && { Authorization: 'Bearer ' + ses } }, body: d && JSON.stringify(d) }); x = await r.json().catch(() => ({})); } catch { throw Error('No hay conexión.'); }
    if (r.ok) return x; if (r.status === 401 && lee(SES)?.sesion === ses) pon(SES, null); throw Object.assign(Error(x.error || 'No se ha podido completar. Prueba otra vez.'), { estado: r.status });
  };
  const llave = async (correo, c) => { // lenta a propósito: así no se pueden probar millones de contraseñas
    const E = new TextEncoder(), k = await crypto.subtle.importKey('raw', E.encode(c), 'PBKDF2', false, ['deriveBits']);
    return Array.from(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: E.encode('super-slop ' + correo), iterations: 600000 }, k, 256)), b => b.toString(16).padStart(2, '0')).join('');
  };
  const auth = async (que, correo, c, nombre) => {
    if (!CFG.url) throw Error('Las cuentas todavía no están activadas.'); correo = correo.trim().toLowerCase(); if (c.length < 6) throw Error('La contraseña necesita al menos 6 caracteres.');
    pon(SES, await pide(que, { correo, llave: await llave(correo, c), nombre }, '')); vacia();
  };

  // los partidos van primero a la cola de este navegador y de ahí a la cuenta; si no hay conexión, se suben la próxima vez
  const vacia = () => yendo ||= (async () => {
    for (;;) { const s = lee(SES), p = s && CFG.url && (lee(COLA) || []).find(x => x.uid === s.uid); if (!p) return;
      try { await pide('/partido', p, s.sesion); } catch (e) { if (e.estado !== 400 && e.estado !== 413) return; console.warn('Partido no guardado', e); }
      const L = (lee(COLA) || []).filter(x => x.id !== p.id); pon(COLA, L.length ? L : null); }
  })().finally(() => { yendo = null; });

  setTimeout(vacia, 3000);
  return {
    CFG, get lista() { return !!CFG.url; }, get nombre() { return lee(SES)?.nombre || ''; },
    crea: (correo, c, nombre) => auth('/crea', correo, c, nombre), entra: (correo, c) => auth('/entra', correo, c),
    sal() { const s = lee(SES); pon(SES, null); if (s && CFG.url) pide('/sal', {}, s.sesion).catch(() => { }); },
    // d: { juego: 'tenis', dep: 'Pádel', res: 'g' | 'p' | 'e', marcador, yo: [personajes], rival: [personajes], contra: quién jugaba, pista, modo: 'maquina' | 'local' | 'linea' }
    partido(d) { const s = lee(SES); if (!s || !CFG.url) return; pon(COLA, [...(lee(COLA) || []).slice(-99), { ...d, fecha: Date.now(), uid: s.uid, id: Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('') }]); return vacia(); },
    async perfil() { await vacia(); return pide('/perfil'); }, // { nombre, dep: { Tenis: { g, p, e } }, pj_tenis: { Goku: 3 }, pj_street, partidos: [los 30 últimos] }
  };
})();
