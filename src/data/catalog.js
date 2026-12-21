// Catálogo completo (estructura tipo Shopify: producto → opciones → variantes, colecciones por etiquetas).
// Precios de ejemplo en ARS (precio de lista). Transferencia 10% OFF, 6 cuotas sin interés.
const I = (k) => `/img/${k}.webp`;

export const COLLECTIONS = [
  { slug: 'todos', title: 'Todos los productos', short: 'Todos', img: I('hero'), desc: 'Todo lo que fabricamos, directo de la planta a tu casa.' },
  { slug: 'ofertas', title: 'Ofertas', short: 'Ofertas', img: I('combo'), desc: 'Precios rebajados y packs con descuento de fábrica. Stock limitado.' },
  { slug: 'ropa', title: 'Cuidado de la ropa', short: 'Ropa', img: I('ropa'), desc: 'Detergentes, jabón en polvo y quitamanchas para un lavado que rinde.' },
  { slug: 'suavizantes', title: 'Suavizantes', short: 'Suavizantes', img: I('suavizante'), desc: 'Tres aromas que duran días en la ropa, en 1 y 3 litros.' },
  { slug: 'cocina', title: 'Cocina y vajilla', short: 'Cocina', img: I('vajilla'), desc: 'Lavavajillas concentrados y desengrasantes que cortan la grasa al instante.' },
  { slug: 'hogar', title: 'Limpieza del hogar', short: 'Hogar', img: I('limpiapisos'), desc: 'Pisos, baños y vidrios impecables con fórmulas concentradas.' },
  { slug: 'packs', title: 'Packs y ahorro', short: 'Packs', img: I('pack-hogar'), desc: 'Combiná y ahorrá: los productos que más se usan juntos, con descuento.' },
  { slug: 'mayorista', title: 'Formato mayorista', short: 'Mayorista', img: I('mayorista'), desc: 'Bidones de 5 litros para casas grandes, comercios y gastronomía.' }
];

// v: variantes [etiqueta, precio, precio anterior, litros, imagen opcional]
export const CATALOG = [
  { id: 'ropa', href: '/productos/ropa', title: 'Detergente Líquido para Ropa', type: 'Detergente', cols: ['ropa', 'ofertas', 'mayorista'], img: I('ropa'), hover: I('lavadero'), tag: 'Más vendido', sold: 1, isNew: 0,
    claim: 'Hasta 60 lavados por bidón', opt: 'Tamaño', v: [['1 L', 6500, 0, 1], ['3 L', 15900, 17700, 3], ['5 L', 24900, 0, 5, I('ropa-5l')]], def: 1, kw: 'jabon liquido lavarropas lavado' },
  { id: 'polvo', title: 'Jabón en Polvo para Lavarropas', type: 'Detergente', cols: ['ropa'], img: I('polvo'), hover: I('lavadero'), sold: 6, isNew: 1,
    claim: 'Baja espuma, para carga frontal y superior', opt: 'Tamaño', v: [['800 g', 4900, 0, 0.8], ['3 kg', 13900, 0, 3]], def: 1, kw: 'polvo jabon lavarropas ropa' ,
    desc: ['Jabón en polvo de baja espuma con enzimas, apto para lavarropas automáticos de carga frontal y superior.', ['Rinde', 'La bolsa de 3 kg rinde hasta 50 lavados con la dosis recomendada.'], ['Uso', 'Una medida (75 g) para carga normal. En agua fría o templada.']] },
  { id: 'quitamanchas', title: 'Quitamanchas Prelavado', type: 'Quitamanchas', cols: ['ropa'], img: I('quitamanchas'), sold: 9, isNew: 1, stock: false,
    claim: 'Saca grasa, vino y pasto antes del lavado', opt: 'Tamaño', v: [['500 ml', 5400, 6300, 0.5]], def: 0, kw: 'manchas quitamanchas prelavado ropa vino grasa',
    desc: ['Spray de prelavado que actúa sobre manchas difíciles: grasa, vino, café, pasto y cuello de camisa.', ['Uso', 'Rociar sobre la mancha seca, dejar actuar 5 minutos y lavar como siempre.'], ['Apto', 'Ropa blanca y de color. Probar antes en una zona no visible.']] },
  { id: 'suavizante', href: '/productos/suavizante', title: 'Suavizante Concentrado', type: 'Suavizante', cols: ['suavizantes', 'ropa'], img: I('suavizante'), hover: I('lavadero'), tag: 'Nuevos aromas', sold: 2, isNew: 0,
    claim: '3 aromas que duran días', opt: 'Tamaño', v: [['1 L', 4900, 0, 1], ['3 L', 11900, 0, 3]], def: 1, opt2: ['Aroma', ['Lavanda', 'Primavera', 'Bebé']], kw: 'perfume aroma ropa lavanda bebe' },
  { id: 'vajilla', href: '/productos/vajilla', title: 'Lavavajillas Concentrado Limón', type: 'Lavavajillas', cols: ['cocina', 'mayorista'], img: I('vajilla'), hover: I('cocina'), tag: 'Rinde x3', sold: 3, isNew: 0,
    claim: 'Una gota corta la grasa', opt: 'Tamaño', v: [['500 ml', 2900, 0, 0.5], ['1,5 L', 6900, 0, 1.5], ['5 L', 19900, 0, 5, I('vajilla-5l')]], def: 1, kw: 'detergente platos vajilla limon' },
  { id: 'multiuso', href: '/productos/multiuso', title: 'Desengrasante Multiuso con Gatillo', type: 'Desengrasante', cols: ['cocina', 'hogar'], img: I('multiuso'), hover: I('cocina'), tag: 'También x mayor', sold: 4, isNew: 0,
    claim: 'Cocina, baño, pisos y taller', opt: 'Tamaño', v: [['900 ml', 5900, 0, 0.9]], def: 0, kw: 'grasa limpiador spray gatillo taller' },
  { id: 'desengrasante-5l', title: 'Desengrasante Profesional', type: 'Desengrasante', cols: ['cocina', 'mayorista', 'ofertas'], img: I('desengrasante-5l'), hover: I('gastro'), sold: 7, isNew: 1,
    claim: 'Para cocinas de alto uso y gastronomía', opt: 'Tamaño', v: [['5 L', 17900, 21000, 5]], def: 0, kw: 'grasa profesional gastronomia bidon industrial',
    desc: ['Desengrasante alcalino de uso profesional para planchas, campanas, freidoras y pisos de cocina.', ['Dilución', 'Puro para grasa carbonizada; 1 en 10 para limpieza diaria.'], ['Formato', 'Bidón de 5 L con tapa a rosca. Ideal para recargar el gatillo de 900 ml.']] },
  { id: 'limpiahornos', title: 'Limpiahornos y Parrillas', type: 'Desengrasante', cols: ['cocina'], img: I('limpiahornos'), hover: I('cocina'), sold: 10, isNew: 1,
    claim: 'Espuma que se adhiere y afloja la grasa quemada', opt: 'Tamaño', v: [['500 ml', 6200, 0, 0.5]], def: 0, kw: 'horno parrilla grasa quemada asado',
    desc: ['Espuma activa para hornos, anafes, parrillas y rejillas. Afloja la grasa quemada sin rasquetear.', ['Uso', 'Aplicar en frío, dejar actuar 15 minutos y retirar con esponja húmeda.'], ['Precaución', 'Usar guantes. No aplicar sobre superficies calientes ni aluminio.']] },
  { id: 'limpiapisos', title: 'Limpiapisos Concentrado', type: 'Limpiapisos', cols: ['hogar'], img: I('limpiapisos'), sold: 5, isNew: 0,
    claim: 'Perfuma toda la casa por horas', opt: 'Tamaño', v: [['2 L', 4200, 0, 2]], def: 0, opt2: ['Aroma', ['Lavanda', 'Pino', 'Marina']], kw: 'pisos piso perfume lavanda ceramico porcelanato',
    desc: ['Limpiador perfumado concentrado para cerámicos, porcelanatos, vinílicos y mosaicos.', ['Rinde', 'Medio vaso en un balde de 5 L. La botella de 2 L rinde 40 baldes.'], ['Aromas', 'Lavanda, Pino y Marina.']] },
  { id: 'lavandina', title: 'Lavandina en Gel', type: 'Lavandina', cols: ['hogar'], img: I('lavandina'), sold: 8, isNew: 0,
    claim: 'Se adhiere a las superficies y no salpica', opt: 'Tamaño', v: [['1 L', 3600, 0, 1]], def: 0, kw: 'lavandina cloro desinfectante baño inodoro gel',
    desc: ['Lavandina espesa que se adhiere a inodoros, azulejos y juntas para desinfectar y blanquear.', ['Uso', 'Aplicar puro, dejar actuar 10 minutos y enjuagar.'], ['Precaución', 'No mezclar con otros productos de limpieza.']] },
  { id: 'limpiavidrios', title: 'Limpiavidrios con Gatillo', type: 'Limpiavidrios', cols: ['hogar'], img: I('limpiavidrios'), sold: 11, isNew: 0,
    claim: 'Sin aureolas, secado rápido', opt: 'Tamaño', v: [['500 ml', 3900, 0, 0.5]], def: 0, kw: 'vidrios ventanas espejos mamparas',
    desc: ['Limpia vidrios, espejos, mamparas y pantallas sin dejar marcas.', ['Uso', 'Rociar y pasar un paño de microfibra seco.']] },
  { id: 'antisarro', title: 'Limpiador de Baño Antisarro', type: 'Limpiador de baño', cols: ['hogar', 'ofertas'], img: I('antisarro'), sold: 12, isNew: 1,
    claim: 'Saca sarro y restos de jabón en un paso', opt: 'Tamaño', v: [['500 ml', 4800, 5600, 0.5]], def: 0, kw: 'baño sarro griferia mampara inodoro',
    desc: ['Remueve sarro, restos de jabón y manchas de agua dura en griferías, mamparas y azulejos.', ['Uso', 'Rociar, esperar 2 minutos, frotar y enjuagar.']] },
  { id: 'combo', title: 'Combo Casa Completa', type: 'Pack', cols: ['packs', 'ofertas'], img: I('combo'), sold: 13, isNew: 0, tag: 'Promo del mes',
    claim: 'Ropa 3 L + Vajilla 1,5 L + Suavizante 3 L + Multiuso', opt: 'Contenido', v: [['4 productos', 30450, 40600, 0]], def: 0, kw: 'combo pack ahorro' },
  { id: 'rutina', title: 'Pack Rutina Lavado', type: 'Pack', cols: ['packs', 'ofertas', 'ropa'], img: I('rutina'), sold: 14, isNew: 0,
    claim: 'Detergente 3 L + Suavizante 3 L', opt: 'Contenido', v: [['2 bidones de 3 L', 22240, 27800, 6]], def: 0, kw: 'pack lavado ropa suavizante',
    desc: ['Los dos bidones que más se usan en el lavadero, con 20% OFF.', ['Incluye', 'Detergente Líquido para Ropa 3 L + Suavizante Concentrado 3 L (aroma a elección por WhatsApp).']] },
  { id: 'pack-cocina', title: 'Pack Cocina sin Grasa', type: 'Pack', cols: ['packs', 'cocina', 'ofertas'], img: I('pack-cocina'), sold: 15, isNew: 1,
    claim: 'Lavavajillas 1,5 L + Desengrasante + Limpiahornos', opt: 'Contenido', v: [['3 productos', 15200, 19000, 0]], def: 0, kw: 'pack cocina grasa horno',
    desc: ['Todo para la cocina en un solo pack, con 20% OFF.', ['Incluye', 'Lavavajillas Concentrado Limón 1,5 L + Desengrasante Multiuso 900 ml + Limpiahornos 500 ml.']] },
  { id: 'pack-hogar', title: 'Pack Hogar Impecable', type: 'Pack', cols: ['packs', 'hogar', 'ofertas'], img: I('pack-hogar'), sold: 16, isNew: 1,
    claim: 'Limpiapisos + Lavandina gel + Limpiavidrios + Antisarro', opt: 'Contenido', v: [['4 productos', 13400, 16500, 0]], def: 0, kw: 'pack hogar baño pisos vidrios',
    desc: ['Los cuatro básicos para pisos, baños y vidrios, con casi 20% OFF.', ['Incluye', 'Limpiapisos 2 L + Lavandina en gel 1 L + Limpiavidrios 500 ml + Antisarro 500 ml.']] }
].map((p) => {
  const v = p.v.map(([label, price, old, liters, img]) => ({ label, price, old, liters, img: img || p.img }));
  const d = v[p.def];
  return { stock: true, href: `/productos/${p.id}`, ...p, v, price: d.price, old: d.old, from: Math.min(...v.map((x) => x.price)), multi: v.length > 1 || !!p.opt2 };
});

export const inCol = (slug) => (slug === 'todos' ? CATALOG : CATALOG.filter((p) => p.cols.includes(slug)));
export const byId = (id) => CATALOG.find((p) => p.id === id);
export const TYPES = [...new Set(CATALOG.map((p) => p.type))];
