export const fmt = (n) => '$' + Math.round(n).toLocaleString('es-AR');
export const LOGO = 'https://dcdn-us.mitiendanube.com/stores/008/628/654/themes/common/logo-7546046393347486316-1797124176-282e0bae9dcb37a9bc2868fecce825521797124177-320-0.webp';
// price = precio de lista (tarjeta). Transferencia: 10% OFF. 6 cuotas sin interés.
export const trf = (p) => Math.round(p * 0.9);
export const cuota = (p) => Math.round(p / 6);
export const products = [
  { id:'ropa', href:'/productos/ropa', name:'Detergente Líquido para Ropa 3 L', claim:'Hasta 60 lavados por bidón', price:15900, old:17700, tag:'MÁS VENDIDO', short:'Ropa', cat:'Ropa', sku:'EB-ROP-3L', shape:'bidon', color:'#002B55', variant:'1 bidón', liters:3, kw:'detergente jabon jabón liquido lavarropas lavado ropa lavanderia lavandería' },
  { id:'vajilla', href:'/productos/vajilla', name:'Lavavajillas Concentrado Limón 1,5 L', claim:'Una gota corta la grasa', price:6900, old:0, tag:'RINDE x3', short:'Vajilla', cat:'Cocina', sku:'EB-VAJ-15', shape:'botella', color:'#B8942A', variant:'1,5 L', liters:1.5, kw:'lavavajillas detergente platos vajilla cocina grasa limon limón' },
  { id:'suavizante', href:'/productos/suavizante', name:'Suavizante Concentrado 3 L', claim:'3 aromas que duran días', price:11900, old:0, tag:'NUEVOS AROMAS', short:'Suavizante', cat:'Ropa', sku:'EB-SUA-3L', shape:'bidon', color:'#5B4B8A', variant:'Lavanda · Compra única', liters:3, kw:'suavizante perfume aroma ropa lavanda bebe bebé suscripcion' },
  { id:'multiuso', href:'/productos/multiuso', name:'Desengrasante Multiuso con Gatillo 900 ml', claim:'Cocina, baño, pisos y taller', price:5900, old:0, tag:'TAMBIÉN x MAYOR', short:'Multiuso', cat:'Hogar', sku:'EB-MUL-900', shape:'gatillo', color:'#101820', variant:'1 unidad', liters:0.9, kw:'desengrasante multiuso grasa limpiador baño cocina pisos taller gatillo spray mayorista' }
];
export const combos = [
  { id:'combo', href:'/#combo', name:'Combo Casa Completa (4 productos)', claim:'Ropa + Vajilla + Suavizante + Multiuso', price:30450, old:40600, tag:'25% OFF', variant:'Ropa + Vajilla + Suavizante + Multiuso', shapes:['bidon','botella','gatillo'] },
  { id:'rutina', href:'/productos/suavizante', name:'Rutina Lavado: Detergente + Suavizante', claim:'Los dos bidones de 3 L', price:22240, old:27800, tag:'20% OFF', variant:'Ropa 3 L + Suavizante 3 L', shapes:['bidon','bidon'] }
];
