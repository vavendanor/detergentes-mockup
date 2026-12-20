export const fmt = (n) => '$' + Math.round(n).toLocaleString('es-AR');
export const products = [
  { id:'ropa', href:'/productos/ropa', name:'Detergente para Ropa 3 L', claim:'Hasta 60 lavados por bidón', price:14310, tag:'MÁS VENDIDO', short:'Ropa', shape:'bidon', color:'#1D4ED8', bg:'#EEF4FF', tint:'#D6E4FF' },
  { id:'vajilla', href:'/productos/vajilla', name:'Lavavajillas Concentrado 1,5 L', claim:'Una gota corta la grasa', price:6210, tag:'RINDE x3', short:'Vajilla', shape:'botella', color:'#3F7D20', bg:'#F0FAEC', tint:'#D9F2CF' },
  { id:'suavizante', href:'/productos/suavizante', name:'Suavizante 3 L', claim:'3 aromas que duran días', price:10710, tag:'NUEVOS AROMAS', short:'Suavizante', shape:'bidon', color:'#6D28D9', bg:'#F6F1FF', tint:'#E6DBFF' },
  { id:'multiuso', href:'/productos/multiuso', name:'Desengrasante Multiuso 900 ml', claim:'Cocina, baño y pisos', price:5310, tag:'TAMBIÉN x MAYOR', short:'Multiuso', shape:'gatillo', color:'#C2410C', bg:'#FFF3EC', tint:'#FFDCC7' }
];
