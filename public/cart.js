// Carrito simulado (localStorage). Demo: no procesa pagos reales.
(function () {
  const KEY = 'tm_cart_v1';
  const fmt = (n) => '$' + Math.round(n).toLocaleString('es-AR');
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (c) => { localStorage.setItem(KEY, JSON.stringify(c)); badge(); };
  function badge() {
    const n = get().reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; el.hidden = n === 0; });
  }
  function add(item) {
    const c = get();
    const key = item.id + '|' + item.variant;
    const ex = c.find((i) => i.key === key);
    if (ex) ex.qty += item.qty || 1; else c.push({ ...item, key, qty: item.qty || 1 });
    save(c); toast(item);
  }
  function setQty(key, qty) {
    let c = get();
    const it = c.find((i) => i.key === key);
    if (it) it.qty = qty;
    c = c.filter((i) => i.qty > 0);
    save(c);
  }
  function toast(item) {
    let t = document.getElementById('tm-toast');
    if (!t) {
      t = document.createElement('div'); t.id = 'tm-toast'; t.className = 'toast'; t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.innerHTML = '';
    const msg = document.createElement('span'); msg.textContent = '✓ ' + item.name + ' agregado';
    const a = document.createElement('a'); a.href = '/carrito'; a.textContent = 'Ver carrito';
    t.append(msg, a); t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3500);
  }
  const totals = () => {
    const sub = get().reduce((s, i) => s + i.price * i.qty, 0);
    return { sub, transfer: sub * 0.9, cuota: sub / 6, free: 40000, left: 40000 - sub };
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    add({ id: b.dataset.id, name: b.dataset.name, variant: b.dataset.variant || '', price: Number(b.dataset.price), color: b.dataset.color || '#101820', qty: Number(b.dataset.qty || 1) });
    if (b.dataset.go) location.href = b.dataset.go;
  });
  window.TMCart = { get, add, setQty, totals, fmt, clear: () => save([]), badge };
  document.addEventListener('DOMContentLoaded', badge);
})();
