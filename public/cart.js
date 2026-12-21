// Carrito simulado (localStorage) con panel lateral. Demo: no procesa pagos reales.
(function () {
  const KEY = 'tm_cart_v1', TERMS = 'tm_terms_ok', FREE = 40000;
  const fmt = (n) => '$' + Math.round(n).toLocaleString('es-AR');
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return mem || []; } };
  const save = (c) => { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {} mem = c; badge(); renderDrawer(); document.dispatchEvent(new CustomEvent('tmcart')); };
  let mem = null;
  const count = () => get().reduce((s, i) => s + i.qty, 0);
  function badge() {
    const n = count();
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; el.hidden = n === 0; });
  }
  function add(item) {
    const c = get();
    const key = item.id + '|' + item.variant;
    const ex = c.find((i) => i.key === key);
    if (ex) ex.qty += item.qty || 1; else c.push({ ...item, key, qty: item.qty || 1 });
    save(c);
  }
  function setQty(key, qty) {
    let c = get();
    const it = c.find((i) => i.key === key);
    if (it) it.qty = qty;
    c = c.filter((i) => i.qty > 0);
    save(c);
  }
  const totals = () => {
    const sub = get().reduce((s, i) => s + i.price * i.qty, 0);
    return { sub, transfer: sub * 0.9, cuota: sub / 6, free: FREE, left: FREE - sub, sinImp: sub / 1.21 };
  };
  const termsOk = () => sessionStorage.getItem(TERMS) === '1';
  const setTerms = (v) => { if (v) sessionStorage.setItem(TERMS, '1'); else sessionStorage.removeItem(TERMS); document.querySelectorAll('[data-terms]').forEach((c) => { c.checked = v; }); syncPay(); };
  function syncPay() {
    const ok = termsOk();
    document.querySelectorAll('[data-needs-terms]').forEach((b) => { b.setAttribute('aria-disabled', String(!ok)); b.classList.toggle('is-off', !ok); });
  }

  // ---------- Panel lateral ----------
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  let drawer, list, foot, lastFocus;
  function build() {
    if (drawer) return;
    const ov = el('div', 'cd-ov'); ov.addEventListener('click', close);
    drawer = el('aside', 'cd'); drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true'); drawer.setAttribute('aria-labelledby', 'cdTitle'); drawer.tabIndex = -1;
    const head = el('div', 'cd-head');
    const h = el('h2', '', 'Tu carrito'); h.id = 'cdTitle';
    const x = el('button', 'ibtn', '✕'); x.setAttribute('aria-label', 'Cerrar carrito'); x.addEventListener('click', close); x.id = 'cdClose';
    head.append(h, x);
    const ship = el('div', 'cd-ship'); ship.innerHTML = '<div id="cdShipMsg"></div><div class="cd-bar"><i id="cdBar"></i></div>';
    list = el('div', 'cd-list');
    foot = el('div', 'cd-foot');
    foot.innerHTML =
      '<div class="cd-row"><span>Subtotal</span><b id="cdSub"></b></div>' +
      '<div class="cd-row cd-small"><span>Precio sin impuestos nacionales</span><span id="cdSin"></span></div>' +
      '<div class="cd-row cd-trf"><span>Pagando con transferencia</span><b id="cdTrf"></b></div>' +
      '<div class="cd-small" id="cdCuo"></div>' +
      '<label class="cd-terms"><input type="checkbox" data-terms id="cdTerms"> <span>Leí y acepto los <a href="/legales/terminos" target="_blank" rel="noopener">Términos y Condiciones</a> y la <a href="/legales/privacidad" target="_blank" rel="noopener">Política de Privacidad</a>.</span></label>' +
      '<div class="cd-warn" id="cdWarn" hidden role="alert">Para continuar tenés que aceptar los Términos y Condiciones.</div>' +
      '<a href="/checkout" class="btn gold block" data-needs-terms id="cdGo">Iniciar compra</a>' +
      '<a href="/carrito" class="cd-link">Ver carrito completo</a>' +
      '<div class="cd-small" style="text-align:center">10 días para arrepentirte · 30 días para devolver · Compra protegida</div>';
    drawer.append(head, ship, list, foot);
    document.body.append(ov, drawer);
    drawer._ov = ov;
    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { const f = [...drawer.querySelectorAll('a[href],button,input')].filter((n) => n.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    foot.querySelector('#cdTerms').addEventListener('change', (e) => { setTerms(e.target.checked); foot.querySelector('#cdWarn').hidden = true; });
  }
  function renderDrawer() {
    if (!drawer) return;
    const items = get(), t = totals();
    drawer.querySelector('#cdTitle').textContent = 'Tu carrito (' + count() + ')';
    drawer.querySelector('#cdShipMsg').textContent = t.left > 0 ? 'Te faltan ' + fmt(t.left) + ' para el envío gratis' : '¡Tenés envío gratis!';
    drawer.querySelector('#cdBar').style.width = Math.min(100, t.sub / FREE * 100) + '%';
    list.replaceChildren();
    if (!items.length) {
      const e = el('div', 'cd-empty'); e.append(el('b', '', 'Tu carrito está vacío'), el('p', 'muted', 'Sumá productos para ver el ahorro de fábrica.'));
      const a = el('a', 'btn', 'Ver productos'); a.href = '/#productos'; a.addEventListener('click', close); e.append(a); list.append(e);
    }
    items.forEach((it) => {
      const row = el('div', 'cd-item');
      const th = el('div', 'cd-th'); if (it.img) { const im = el('img'); im.src = it.img; im.alt = ''; th.append(im); } else { th.style.background = (it.color || '#101820') + '1f'; const bt = el('i'); bt.style.background = it.color || '#101820'; th.append(bt); }
      const mid = el('div', 'cd-mid');
      const top = el('div', 'cd-top'); top.append(el('b', '', it.name), el('b', 'cd-pr', fmt(it.price * it.qty)));
      const st = el('div', 'cd-step'); const q = el('div', 'qty');
      const mk = (l, a, d) => { const b = el('button', '', l); b.setAttribute('aria-label', a); b.addEventListener('click', () => setQty(it.key, it.qty + d)); return b; };
      q.append(mk('−', 'Restar uno', -1), el('span', '', it.qty), mk('+', 'Sumar uno', 1));
      const rm = el('button', 'cd-rm', 'Quitar'); rm.addEventListener('click', () => setQty(it.key, 0));
      st.append(q, rm);
      mid.append(top, el('div', 'cd-var', it.variant), st);
      row.append(th, mid); list.append(row);
    });
    foot.hidden = !items.length;
    foot.querySelector('#cdSub').textContent = fmt(t.sub);
    foot.querySelector('#cdSin').textContent = fmt(t.sinImp);
    foot.querySelector('#cdTrf').textContent = fmt(t.transfer);
    foot.querySelector('#cdCuo').textContent = 'o 6 cuotas sin interés de ' + fmt(t.cuota) + ' · CFT 0,00% · TNA 0,00%';
    foot.querySelector('#cdTerms').checked = termsOk();
    syncPay();
  }
  function open() {
    build(); renderDrawer(); lastFocus = document.activeElement;
    document.documentElement.classList.add('cd-lock');
    requestAnimationFrame(() => { drawer.classList.add('open'); drawer._ov.classList.add('open'); });
    setTimeout(() => drawer.querySelector('#cdClose').focus(), 60);
  }
  function close() {
    if (!drawer) return;
    drawer.classList.remove('open'); drawer._ov.classList.remove('open');
    document.documentElement.classList.remove('cd-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    const gate = e.target.closest('[data-needs-terms]');
    if (gate && !termsOk()) {
      e.preventDefault();
      const w = document.getElementById(gate.id === 'cdGo' ? 'cdWarn' : 'pgWarn'); if (w) w.hidden = false;
      const box = gate.id === 'cdGo' ? document.getElementById('cdTerms') : document.querySelector('main [data-terms]'); if (box) box.focus();
      return;
    }
    if (e.target.closest('[data-open-cart]')) { e.preventDefault(); open(); return; }
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    add({ id: b.dataset.id, name: b.dataset.name, variant: b.dataset.variant || '', price: Number(b.dataset.price), color: b.dataset.color || '#101820', img: b.dataset.img || '', qty: Number(b.dataset.qty || 1) });
    if (b.dataset.go) location.href = b.dataset.go; else if (b.dataset.silent != null) toast(b.dataset.name); else open();
  });
  document.addEventListener('change', (e) => { if (e.target.matches('main [data-terms]')) { setTerms(e.target.checked); const w = document.getElementById('pgWarn'); if (w) w.hidden = true; } });
  let tt;
  function toast(name) {
    let t = document.getElementById('tmToast');
    if (!t) { t = el('div', 'toast'); t.id = 'tmToast'; t.setAttribute('role', 'status'); const s = el('span'); const a = el('a', '', 'Ver carrito'); a.href = '#'; a.addEventListener('click', (e) => { e.preventDefault(); t.classList.remove('show'); open(); }); t.append(s, a); document.body.append(t); }
    t.firstChild.textContent = '✓ ' + name + ' agregado';
    t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600);
  }
  window.TMCart = { toast, get, add, setQty, totals, fmt, clear: () => save([]), badge, open, close, termsOk };
  document.addEventListener('DOMContentLoaded', () => { badge(); document.querySelectorAll('main [data-terms]').forEach((c) => { c.checked = termsOk(); }); syncPay(); });
})();
