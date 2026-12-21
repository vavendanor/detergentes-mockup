import { BIZ } from './site.js';
const B = BIZ;
const vendor = `${B.legalName} (marca ${B.brand}), CUIT ${B.cuit}, con domicilio en ${B.address}, correo ${B.emailConsumer}`;
// Textos modelo para el mockup. Deben ser revisados por el estudio jurídico del cliente.
export const legal = {
  terminos: {
    t: 'Términos y Condiciones',
    d: 'Condiciones de compra en la tienda online de El Bronx: precios, pagos, envíos, derecho de arrepentimiento y garantía.',
    s: [
      ['1. Quiénes somos', `Esta tienda es operada por ${vendor}. Atención al consumidor: ${B.claimsArea}, ${B.phone}, ${B.hours}.`],
      ['2. Aceptación', 'Estos Términos se aceptan de forma expresa al marcar la casilla correspondiente antes de iniciar el pago. Navegar el sitio no implica aceptación. Podés descargar o imprimir este texto en cualquier momento.'],
      ['3. Productos e información', 'Los productos son domisanitarios elaborados en nuestra planta e inscriptos ante la autoridad sanitaria. En cada ficha informamos características, contenido neto, modo de uso, precauciones y número de registro. Las imágenes son ilustrativas.'],
      ['4. Precios', 'Todos los precios están expresados en pesos argentinos (ARS) e incluyen IVA. Junto a cada precio se informa el "Precio sin impuestos nacionales". El precio vigente es el publicado al momento de confirmar la compra.'],
      ['5. Medios de pago', 'Tarjetas de crédito en hasta 6 cuotas sin interés (CFT 0,00% · TNA 0,00%), tarjetas de débito, Mercado Pago y transferencia bancaria con 10% de descuento. Los datos de tarjeta se procesan en la pasarela de pago y nunca quedan almacenados en nuestros servidores.'],
      ['6. Envíos y retiro', 'Despachamos en 24 a 72 h hábiles a todo el país. El envío es sin cargo en compras superiores a $40.000; en el resto, el costo se informa antes de pagar. Podés retirar sin cargo en planta.'],
      ['7. Derecho de arrepentimiento', 'Podés revocar la compra dentro de los 10 días corridos desde la entrega o la celebración del contrato, lo último que ocurra, sin costo ni responsabilidad (art. 34, Ley 24.240). Escribinos desde la página de Contacto con tu número de pedido; no requiere registración. Te enviamos un código de solicitud dentro de las 24 h. Los gastos de devolución quedan a nuestro cargo.'],
      ['8. Garantía y cambios', 'Si un producto llega dañado o con defectos, lo reponemos sin costo. Además, ofrecemos 30 días de satisfacción garantizada para productos cerrados.'],
      ['9. Suscripciones', 'Las compras con suscripción se renuevan cada 30 días. Podés darte de baja cuando quieras por el mismo medio en que te suscribiste, sin preaviso ni cargos adicionales. Te enviamos la constancia dentro de las 72 h.'],
      ['10. Reseñas', 'Publicamos todas las opiniones de compras verificadas, positivas o negativas, salvo contenido ofensivo o datos personales de terceros.'],
      ['11. Datos personales', 'Tratamos tus datos según nuestra Política de Privacidad y la Ley 25.326.'],
      ['12. Modificaciones', 'Los cambios a estos Términos se aplican solo a compras futuras y se informan en esta página con su fecha de vigencia.'],
      ['13. Jurisdicción', 'Ante cualquier controversia rigen las leyes de la República Argentina, y es competente el tribunal correspondiente al domicilio del consumidor.']
    ]
  },
  privacidad: {
    t: 'Política de Privacidad',
    d: 'Cómo El Bronx recolecta, usa y protege tus datos personales según la Ley 25.326.',
    s: [
      ['Responsable', `El responsable de la base de datos es ${vendor}. Base inscripta ante la Agencia de Acceso a la Información Pública [N° de inscripción].`],
      ['Qué datos pedimos y para qué', 'Nombre, email, teléfono y dirección de entrega, para procesar y entregar tu pedido, emitir la factura y avisarte el estado del envío. Si te suscribís al newsletter, tu email para enviarte promociones. Son obligatorios solo los datos necesarios para la compra; sin ellos no podemos entregarla.'],
      ['Con quién los compartimos', 'Con la empresa de logística y la pasarela de pago, únicamente para completar tu compra. No vendemos ni cedemos tus datos.'],
      ['Tus derechos', `Podés acceder, rectificar, actualizar o suprimir tus datos en forma gratuita escribiendo a ${B.emailConsumer}. El acceso es gratuito en intervalos no inferiores a seis meses, salvo interés legítimo (art. 14, Ley 25.326).`],
      ['Comunicaciones comerciales', 'Cada email o mensaje promocional incluye la forma de darte de baja de manera simple y gratuita.'],
      ['Seguridad', 'El sitio usa cifrado HTTPS. Los pagos se procesan en entornos certificados y no guardamos datos de tarjetas.'],
      ['Órgano de control', 'La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.']
    ]
  },
  cookies: {
    t: 'Política de Cookies',
    d: 'Qué cookies usa la tienda de El Bronx y cómo elegir cuáles aceptar.',
    s: [
      ['Qué son', 'Pequeños archivos que el navegador guarda para que el sitio funcione y para medir su uso.'],
      ['Necesarias', 'Guardan tu carrito y tus preferencias. Son imprescindibles y no pueden desactivarse.'],
      ['Analíticas y de publicidad', 'Miden visitas y el rendimiento de campañas (por ejemplo Google Analytics o Meta). Solo se activan si las aceptás en el aviso de cookies.'],
      ['Cómo cambiar tu elección', 'Podés cambiarla en cualquier momento desde "Configurar cookies", al pie de cada página.']
    ]
  },
  envios: {
    t: 'Envíos, cambios y devoluciones',
    d: 'Plazos de envío, costos, retiro en planta, cambios y devoluciones en El Bronx.',
    s: [
      ['Plazos', 'Despachamos en 24 a 72 h hábiles. El plazo total según tu código postal se informa antes de pagar.'],
      ['Costos', 'Envío sin cargo en compras superiores a $40.000. En el resto, $4.500 a domicilio. Retiro en planta sin cargo.'],
      ['Arrepentimiento', 'Tenés 10 días corridos para arrepentirte de la compra escribiéndonos desde Contacto. Retiramos el producto sin costo y te devolvemos el dinero por el mismo medio de pago.'],
      ['Productos dañados', 'Si el producto llega dañado, escribinos dentro de las 48 h con una foto y lo reponemos sin costo.']
    ]
  },
  promociones: {
    t: 'Bases y condiciones de promociones',
    d: 'Vigencia, alcance y limitaciones de las promociones y descuentos de El Bronx.',
    s: [
      ['Oferente', vendor + '.'],
      ['10% OFF por transferencia', 'Descuento sobre el total de productos al elegir transferencia bancaria. Vigencia: [desde DD/MM/AAAA hasta DD/MM/AAAA]. No acumulable con otros medios de pago.'],
      ['Combo Casa Completa 25% OFF', 'Precio especial del combo de 4 productos. Vigencia: [fechas]. Stock disponible: [cantidad] unidades.'],
      ['3x2 Detergente para Ropa', 'Llevando 3 bidones de 3 L se paga el precio de 2. Vigencia: [fechas].'],
      ['Cupón BIENVENIDA10', '10% de descuento en la primera compra para suscriptos al newsletter. Un uso por persona. No se acumula con el descuento por transferencia ni aplica a combos y packs.'],
      ['Cuotas sin interés', '6 cuotas sin interés con tarjetas de crédito bancarias. CFT 0,00% · TNA 0,00%.']
    ]
  },
  'contratos-de-adhesion': {
    t: 'Contratos de adhesión - Ley N° 24.240 de Defensa del Consumidor',
    d: 'Modelo del contrato de adhesión de compra y suscripción de El Bronx.',
    s: [
      ['Modelo de contrato de compraventa', 'El contrato de compraventa online se rige por los Términos y Condiciones publicados en este sitio, que podés descargar sin cargo antes de comprar.'],
      ['Modelo de contrato de suscripción', 'Suscripción mensual de productos con 15% de descuento, renovación cada 30 días y baja en cualquier momento por el mismo medio de contratación, sin preaviso ni penalidad.']
    ]
  }
};
