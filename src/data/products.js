export const fmt = (n) => '$' + Math.round(n).toLocaleString('es-AR');
export const LOGO = 'https://dcdn-us.mitiendanube.com/stores/008/628/654/themes/common/logo-7546046393347486316-1797124176-282e0bae9dcb37a9bc2868fecce825521797124177-320-0.webp';
// price = precio de lista (tarjeta). Transferencia: 10% OFF. 6 cuotas sin interés.
// Fotos generadas con IA (Higgsfield). LOCAL=true usa las copias optimizadas en /public/img.
const LOCAL = true;
const CDN = {
 "ropa": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220531_db4cb3ef-b7e0-4d6e-b3dc-090fc89fa0d8.98949a52889c20d5643e0c06b5064c68fe30fa2923163788c1f5c992f54610fc.png",
 "vajilla": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220449_bc089128-0a57-4bd8-a5b1-7dfd63873c8e.21fe31eddf2360fe3e3c0e358dcee583df35fe29dc1b395d5b3a2f0b161782fc.png",
 "suavizante": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220530_f6404114-90c7-4f77-85db-7d889af541c5.3978c77f710bc10a0200ddf5896637674bfeb4dafa427bce7061b89398119cf5.png",
 "multiuso": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220451_9df1f2d0-53d0-48b3-8f4c-ead9f4f31080.5cc2a00514366cf37a341fbed054d074b044397dd6f228e65b388ea3fcb1fe7d.png",
 "hero": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220451_2ad8af37-d163-42b9-b08d-52cdaf3785da.fd2cbe23b86a153942bb0b9b8cbbfc36e706049e7c2d69c92cb615f7460dd748.png",
 "planta": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220530_28a0866a-9b20-4585-a6ee-e7215bc37ff6.bc5895e0e34929aa3c2d56fab97847240772681fb81f57bdd4ff3a50cd86b5f9.png",
 "cocina": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220449_59ec4aa4-7214-4229-b295-6c690a11e196.702cb2b20e92b68aab26cf9d8f337ccee8b32052b12ff4bac4abd1194c3b7c39.png",
 "lavadero": "https://d8j0ntlcm91z4.cloudfront.net/user_3HBxwrQOhwHoNMNZ8VkID1gFWV3/hf_20261220_220531_9d9ac0dc-dfa0-43d6-b5dd-5ba9d0ff1947.8f889f7db4d9b7cfe91fe84c8d695a8a998f099b67332820dfd46433109ad6ea.png"
};
export const IMG = Object.fromEntries(Object.keys(CDN).map((k) => [k, LOCAL ? `/img/${k}.webp` : CDN[k]]));
for (const k of ['combo','rutina','mayorista','medida','sarten-antes','sarten-despues','blog-dosis','blog-toallas','gastro']) IMG[k] = `/img/${k}.webp`;
export const trf = (p) => Math.round(p * 0.9);
export const cuota = (p) => Math.round(p / 6);
export const products = [
  { id:'ropa', img:IMG.ropa, use:IMG.lavadero, href:'/productos/ropa', name:'Detergente Líquido para Ropa 3 L', claim:'Hasta 60 lavados por bidón', price:15900, old:17700, tag:'MÁS VENDIDO', short:'Ropa', cat:'Ropa', sku:'EB-ROP-3L', shape:'bidon', color:'#002B55', variant:'1 bidón', liters:3, kw:'detergente jabon jabón liquido lavarropas lavado ropa lavanderia lavandería' },
  { id:'vajilla', img:IMG.vajilla, use:IMG.cocina, href:'/productos/vajilla', name:'Lavavajillas Concentrado Limón 1,5 L', claim:'Una gota corta la grasa', price:6900, old:0, tag:'RINDE x3', short:'Vajilla', cat:'Cocina', sku:'EB-VAJ-15', shape:'botella', color:'#B8942A', variant:'1,5 L', liters:1.5, kw:'lavavajillas detergente platos vajilla cocina grasa limon limón' },
  { id:'suavizante', img:IMG.suavizante, use:IMG.lavadero, href:'/productos/suavizante', name:'Suavizante Concentrado 3 L', claim:'3 aromas que duran días', price:11900, old:0, tag:'NUEVOS AROMAS', short:'Suavizante', cat:'Ropa', sku:'EB-SUA-3L', shape:'bidon', color:'#5B4B8A', variant:'Lavanda · Compra única', liters:3, kw:'suavizante perfume aroma ropa lavanda bebe bebé suscripcion' },
  { id:'multiuso', img:IMG.multiuso, use:IMG.cocina, href:'/productos/multiuso', name:'Desengrasante Multiuso con Gatillo 900 ml', claim:'Cocina, baño, pisos y taller', price:5900, old:0, tag:'TAMBIÉN x MAYOR', short:'Multiuso', cat:'Hogar', sku:'EB-MUL-900', shape:'gatillo', color:'#101820', variant:'1 unidad', liters:0.9, kw:'desengrasante multiuso grasa limpiador baño cocina pisos taller gatillo spray mayorista' }
];
export const combos = [
  { id:'combo', href:'/#combo', name:'Combo Casa Completa (4 productos)', claim:'Ropa + Vajilla + Suavizante + Multiuso', price:30450, old:40600, tag:'25% OFF', variant:'Ropa + Vajilla + Suavizante + Multiuso', img:'/img/combo.webp' },
  { id:'rutina', href:'/productos/suavizante', name:'Rutina Lavado: Detergente + Suavizante', claim:'Los dos bidones de 3 L', price:22240, old:27800, tag:'20% OFF', variant:'Ropa 3 L + Suavizante 3 L', img:'/img/rutina.webp' }
];
