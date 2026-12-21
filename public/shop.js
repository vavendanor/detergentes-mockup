// Comportamiento de tienda tipo Shopify: contador de cantidad en tarjetas y vista rápida de variantes.
(function () {
  const fm = (n) => '$' + Math.round(n).toLocaleString('es-AR');
  const CAT = () => window.CAT || [];
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

  // ---- Contadores – 0 + sincronizados con el carrito ----
  function syncSteps() {
    const cart = window.TMCart ? TMCart.get() : [];
    document.querySelectorAll('[data-step]').forEach((s) => {
      const it = cart.find((i) => i.key === s.dataset.key);
      const n = it ? it.qty : 0;
      s.querySelector('[data-n]').textContent = n;
      s.classList.toggle('has', n > 0);
    });
  }
  document.addEventListener('click', (e) => {
    const d = e.target.closest('[data-dec]');
    if (!d) return;
    const s = d.closest('[data-step]');
    const it = TMCart.get().find((i) => i.key === s.dataset.key);
    if (it) TMCart.setQty(it.key, it.qty - 1);
  });
  document.addEventListener('tmcart', syncSteps);
  document.addEventListener('DOMContentLoaded', syncSteps);

  // ---- Vista rápida (producto con variantes) ----
  let qv, last;
  function closeQv() { if (!qv) return; qv.classList.remove('open'); setTimeout(() => { qv.hidden = true; }, 350); document.documentElement.classList.remove('cd-lock'); if (last) last.focus(); }
  function openQv(id) {
    const p = CAT().find((x) => x.id === id); if (!p) return;
    last = document.activeElement;
    if (!qv) {
      qv = el('div', 'qv'); qv.hidden = true; qv.setAttribute('role', 'dialog'); qv.setAttribute('aria-modal', 'true'); qv.setAttribute('aria-label', 'Vista rápida');
      qv.addEventListener('click', (e) => { if (e.target === qv) closeQv(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && qv && !qv.hidden) closeQv(); });
      document.body.append(qv);
    }
    let vi = p.def, ai = 0, q = 1;
    const box = el('div', 'qv-box');
    const x = el('button', 'ibtn qv-x', '✕'); x.setAttribute('aria-label', 'Cerrar'); x.addEventListener('click', closeQv);
    const im = el('img'); im.alt = p.title; im.width = 500; im.height = 500;
    const bd = el('div', 'qv-bd');
    const ven = el('div', 'pc-ven', 'El Bronx · ' + p.type);
    const h = el('h2', 'qv-t', p.title);
    const pr = el('div', 'pc-pr'); const now = el('span', 'now'); const old = el('s'); pr.append(now, old);
    const tr = el('div', 'pc-tr');
    const opts = el('div');
    const mk = (name, vals, cur, onPick) => {
      const w = el('fieldset', 'qv-opt'); const lg = el('legend'); lg.textContent = name + ': '; const b = el('b', '', vals[cur]); lg.append(b); w.append(lg);
      const row = el('div', 'swatches');
      vals.forEach((v, i) => { const bt = el('button', 'sw', v); bt.type = 'button'; bt.setAttribute('aria-pressed', String(i === cur)); bt.addEventListener('click', () => { row.querySelectorAll('.sw').forEach((z) => z.setAttribute('aria-pressed', 'false')); bt.setAttribute('aria-pressed', 'true'); b.textContent = v; onPick(i); }); row.append(bt); });
      w.append(row); return w;
    };
    if (p.v.length > 1) opts.append(mk(p.opt, p.v.map((v) => v.label), vi, (i) => { vi = i; render(); }));
    if (p.opt2) opts.append(mk(p.opt2[0], p.opt2[1], 0, (i) => { ai = i; render(); }));
    const buy = el('div', 'qv-buy');
    const qty = el('div', 'qty'); const qm = el('button', '', '−'); qm.type = 'button'; qm.setAttribute('aria-label', 'Restar'); const qn = el('span', '', '1'); const qp = el('button', '', '+'); qp.type = 'button'; qp.setAttribute('aria-label', 'Sumar'); qty.append(qm, qn, qp);
    qm.addEventListener('click', () => { q = Math.max(1, q - 1); render(); }); qp.addEventListener('click', () => { q += 1; render(); });
    const add = el('button', 'btn', 'Agregar al carrito'); add.type = 'button'; add.setAttribute('data-add', ''); add.style.flex = '1';
    buy.append(qty, add);
    const more = el('a', 'lnk', 'Ver todos los detalles →'); more.href = p.href;
    add.addEventListener('click', () => setTimeout(closeQv, 10));
    function render() {
      const v = p.v[vi]; const variant = v.label + (p.opt2 ? ' · ' + p.opt2[1][ai] : '');
      im.src = v.img; now.textContent = fm(v.price); now.className = v.old ? 'now sale' : 'now'; old.textContent = v.old ? fm(v.old) : '';
      tr.textContent = ''; const bb = el('b', '', fm(v.price * 0.9)); tr.append(bb, ' con transferencia · 6 x ' + fm(v.price / 6) + ' sin interés');
      qn.textContent = q;
      Object.assign(add.dataset, { id: p.id, name: p.title, variant, price: v.price, qty: q, img: v.img });
    }
    bd.append(ven, h, pr, tr, opts, buy, more);
    box.append(x, im, bd); qv.replaceChildren(box); render();
    qv.hidden = false; document.documentElement.classList.add('cd-lock');
    requestAnimationFrame(() => requestAnimationFrame(() => qv.classList.add('open')));
    setTimeout(() => x.focus(), 60);
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-qv]'); if (b) { e.preventDefault(); openQv(b.dataset.qv); } });
  // Búsqueda: ignora acentos; busca en nombre, tipo, palabras clave y tamaños; filtra por colección.
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  window.TMFind = (text, c) => { const ws = norm(text).split(/\s+/).filter(Boolean); return CAT().filter((p) => (!c || p.cols.includes(c)) && ws.every((w) => norm(p.title + ' ' + p.kw + ' ' + p.v.map((v) => v.label).join(' ')).includes(w))); };
  window.TMShop = { openQv, syncSteps };
})();
