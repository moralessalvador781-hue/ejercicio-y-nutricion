// Datos reales de Café Quetzal — El despertar de un Dios, para la
// sección de la app y la línea de acompañamiento de los platillos.
// Solo estos datos: no se inventa nada del café. Precios y envío
// exactos, sin descuentos: el café siempre va a su precio.
export const CAFE_QUETZAL_NAME = "Café Quetzal — El despertar de un Dios";
export const CAFE_QUETZAL_TITLE = "Café Quetzal® — El despertar de un Dios";
export const CAFE_QUETZAL_LINE =
  "Acompaña este platillo con Café Quetzal — El despertar de un Dios";
export const CAFE_WHATSAPP_URL = "https://wa.me/529981838125";
export const CAFE_WHATSAPP_NUMBER = "+52 998 183 8125";
export const CAFE_INSTAGRAM_URL =
  "https://www.instagram.com/el_despertar_de_un_dios";
export const CAFE_FACEBOOK_URL = "https://www.facebook.com/1190056137515574";

export const CAFE_FACTS: string[] = [
  "Café orgánico de especialidad",
  "Variedad Arábica",
  "Tueste medio",
  "Más de 1800 msnm",
  "87.25 puntos SCA",
  "Región El Soconusco",
  "Sin defectos",
];

export interface CafePresentation {
  label: string;
  priceMxn: number;
}
export const CAFE_PRESENTATIONS: CafePresentation[] = [
  { label: "250 g", priceMxn: 185 },
  { label: "500 g", priceMxn: 290 },
  { label: "1 kg", priceMxn: 549 },
  { label: "2 kg", priceMxn: 1080 },
];

export const CAFE_SHIPPING = {
  tierraMxn: 167,
  aireMxn: 200,
  gratisDesdeKg: 3,
};

// Regalo por la compra de medio kilo: días gratis de la app. El
// servidor usa el mismo número (GIFT_COFFEE_DAYS en server/src/core.ts).
export const CAFE_GIFT_DAYS = 50;
export const CAFE_GIFT_PROMO = `Compra medio kilo de Café Quetzal (500 g, $290) y te regalamos ${CAFE_GIFT_DAYS} días gratis de Ejercicio y Nutrición`;

// Fotos reales del café, en la app (client/public/cafe-quetzal/):
// se ven sin internet, porque van con la app. No se suben al Object
// Storage de Neon (el bucket está al 99% de su cuota).
export const CAFE_PHOTOS: { src: string; alt: string }[] = [
  {
    src: "/cafe-quetzal/bolsa-dorada-estudio.jpg",
    alt: "Bolsa dorada de Café Quetzal de 500 g",
  },
  {
    src: "/cafe-quetzal/tostadora-granos.jpg",
    alt: "Granos de café en la tostadora",
  },
  {
    src: "/cafe-quetzal/bolsa-abierta.jpg",
    alt: "Bolsa abierta de Café Quetzal con granos",
  },
  {
    src: "/cafe-quetzal/taza-cafeteria.jpg",
    alt: "Taza de Café Quetzal en cafetería",
  },
];

// Café de especialidad contra bebidas energizantes: razones cortas y
// directas, persuasivas pero honestas. Sin cifras médicas ni promesas
// de curas: solo lo que el café sí es.
export const CAFE_VS_ENERGY_TITLE = "¿Por qué café y no energizante?";
export const CAFE_VS_ENERGY_INTRO =
  "El energizante te sube de golpe y te deja caer igual de rápido. El café de especialidad te despierta con sabor, sin el bajón brusco.";
export const CAFE_VS_ENERGY_REASONS: string[] = [
  "Cafeína natural del grano, sin nada raro",
  "Sin azúcar añadida: el café solo casi no tiene calorías",
  "Antioxidantes naturales del café",
  "Sin taurina ni colorantes artificiales",
  "Energía más pareja, sin el bajón brusco",
  "Acompaña tus comidas: sabe mejor con tu plato",
];

export function formatPriceMxn(priceMxn: number): string {
  return `$${priceMxn.toLocaleString("es-MX")}`;
}
