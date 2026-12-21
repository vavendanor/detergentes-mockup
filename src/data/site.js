// Datos del comercio. Reemplazar los [corchetes] por los datos reales antes de publicar.
export const SITE = 'https://detergentes-mockup.vercel.app';
export const BIZ = {
  brand: 'El Bronx',
  legalName: '[Razón social S.A.]',
  cuit: '[30-00000000-0]',
  address: '[Calle 1234, Localidad, Provincia, Argentina]',
  email: '[ventas@dominio.com.ar]',
  emailConsumer: '[consumidores@dominio.com.ar]',
  phone: '[+54 11 0000-0000]',
  whatsapp: '[+54 9 11 0000-0000]',
  hours: 'Lunes a viernes de 9 a 17 h',
  claimsArea: 'Área de Atención al Consumidor',
  rnpe: '[RNPE N° 00-000000]',
  domain: 'www.[dominio].com.ar'
};
export const POLICY = { retDays: 30, regretDays: 10, ship: '24 a 72 h hábiles', freeFrom: 40000, shipCost: 4500 };
export const IVA = 1.21;
export const sinImp = (p) => Math.round(p / IVA);
