/* ==========================================================================
   CATÁLOGO FA — Configuración y lógica del catálogo
   ========================================================================== */

/**
 * CONFIGURACIÓN PRINCIPAL
 * Modificá estos valores para actualizar el número de WhatsApp
 * en toda la página automáticamente.
 *
 * whatsappNumber: Solo dígitos con código de país (ej. Argentina: "5491112345678")
 */
const CONFIG = {
  whatsappNumber: '541169215257',
  generalWhatsappMessage:
    '¡Hola! Estoy visitando CATÁLOGO FA y me gustaría hacer una consulta sobre los productos.',
};

/**
 * CATÁLOGO DE PRODUCTOS
 * Para reemplazar la foto de un producto, guardá la imagen real en assets/img/
 * y actualizá la propiedad `image` correspondiente.
 */
const CATALOG_CATEGORIES = [
  {
    id: 'calleras',
    title: 'Calleras',
    badgeLabel: 'Calleras',
    products: [
      {
        id: 'new-lona-strong',
        name: 'New Lona Strong',
        price: '$40.000',
        image: 'assets/img/new-lona-strong.jpg',
        imageAlt: 'Calleras New Lona Strong - CATÁLOGO FA',
        whatsappSubject: 'las Calleras New Lona Strong',
      },
      {
        id: 'kevlon',
        name: 'Kevlon (Kevlar + Hypalon)',
        price: '$55.000',
        image: 'assets/img/kevlon.jpg',
        imageAlt: 'Calleras Kevlon (Kevlar + Hypalon) - CATÁLOGO FA',
        whatsappSubject: 'las Calleras Kevlon (Kevlar + Hypalon)',
      },
    ],
  },
  {
    id: 'munequeras',
    title: 'Muñequeras',
    badgeLabel: 'Muñequeras',
    products: [
      {
        id: 'munequeras-elasticas',
        name: 'Muñequeras Elásticas',
        price: '$16.000',
        image: 'assets/img/munequeras-elasticas.jpg',
        imageAlt: 'Muñequeras Elásticas - CATÁLOGO FA',
        whatsappSubject: 'las Muñequeras Elásticas',
      },
      {
        id: 'munequeras-toalla-15cm',
        name: 'Muñequeras de Toalla – 15 cm',
        price: '$16.000',
        image: 'assets/img/munequeras-toalla.jpg',
        imageAlt: 'Muñequeras de Toalla – 15 cm - CATÁLOGO FA',
        whatsappSubject: 'las Muñequeras de Toalla – 15 cm',
      },
    ],
  },
  {
    id: 'accesorios',
    title: 'Accesorios Deportivos',
    badgeLabel: 'Accesorios Deportivos',
    products: [
      {
        id: 'manga-deportiva',
        name: 'Manga Deportiva',
        price: '$10.000',
        image: 'assets/img/manga-deportiva.jpg',
        imageAlt: 'Manga Deportiva - CATÁLOGO FA',
        whatsappSubject: 'la Manga Deportiva',
      },
      {
        id: 'cinturon-lumbar-alto',
        name: 'Cinturón Lumbar Alto',
        price: '$40.000',
        image: 'assets/img/cinturon-lumbar-alto.jpg',
        imageAlt: 'Cinturón Lumbar Alto - CATÁLOGO FA',
        whatsappSubject: 'el Cinturón Lumbar Alto',
      },
      {
        id: 'soga-de-aluminio',
        name: 'Soga de Aluminio',
        price: '$30.000',
        image: 'assets/img/soga-de-aluminio.jpg',
        imageAlt: 'Soga de Aluminio - CATÁLOGO FA',
        whatsappSubject: 'la Soga de Aluminio',
      },
    ],
  },
];

const WHATSAPP_ICON_PATH =
  'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.37 2.45 1.52.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.58.35.08.13.08.74-.16 1.42z';

/**
 * Construye la URL oficial de WhatsApp (funciona en WhatsApp Web y app móvil).
 */
function buildWhatsAppUrl(message) {
  const cleanNumber = String(CONFIG.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Genera el mensaje predeterminado para cada producto.
 */
function buildProductMessage(product) {
  if (!product.price || product.price === 'Consultar precio') {
    return `¡Hola! Estoy interesado/a en comprar ${product.whatsappSubject}. ¿Me pasan el precio y si tienen stock disponible?`;
  }
  return `¡Hola! Estoy interesado/a en comprar ${product.whatsappSubject} de ${product.price}. ¿Tienen stock disponible?`;
}

/**
 * Crea el ícono SVG de WhatsApp.
 */
function createWhatsAppIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('icon-wa');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('fill', 'currentColor');
  path.setAttribute('d', WHATSAPP_ICON_PATH);

  svg.appendChild(path);
  return svg;
}

/**
 * Construye una tarjeta individual de producto.
 */
function createProductCard(product, categoryLabel) {
  const card = document.createElement('article');
  card.className = 'product-card';

  const media = document.createElement('div');
  media.className = 'product-media';

  const img = document.createElement('img');
  img.className = 'product-image';
  img.src = product.image;
  img.alt = product.imageAlt;
  img.loading = 'lazy';
  img.decoding = 'async';
  media.appendChild(img);

  const body = document.createElement('div');
  body.className = 'product-body';

  const info = document.createElement('div');
  info.className = 'product-info';

  const catTag = document.createElement('span');
  catTag.className = 'product-category-label';
  catTag.textContent = categoryLabel;

  const nameEl = document.createElement('h3');
  nameEl.className = 'product-name';
  nameEl.textContent = product.name;

  const priceEl = document.createElement('p');
  priceEl.className = 'product-price';
  priceEl.textContent = product.price;

  info.append(catTag, nameEl, priceEl);

  const actions = document.createElement('div');
  actions.className = 'product-actions';

  const waBtn = document.createElement('a');
  waBtn.className = 'btn btn-whatsapp-card';
  waBtn.href = buildWhatsAppUrl(buildProductMessage(product));
  waBtn.target = '_blank';
  waBtn.rel = 'noopener noreferrer';
  waBtn.setAttribute('aria-label', `Consultar por WhatsApp sobre ${product.name}`);

  waBtn.appendChild(createWhatsAppIcon());
  waBtn.appendChild(document.createTextNode('Consultar por WhatsApp'));

  actions.appendChild(waBtn);
  body.append(info, actions);
  card.append(media, body);

  return card;
}

/**
 * Renderiza todas las categorías y productos en el contenedor del catálogo.
 */
function renderCatalog() {
  const container = document.getElementById('catalog-container');
  if (!container) return;

  const fragment = document.createDocumentFragment();

  CATALOG_CATEGORIES.forEach((category) => {
    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = category.id;
    section.setAttribute('aria-labelledby', `heading-${category.id}`);

    const header = document.createElement('div');
    header.className = 'category-header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'category-title-wrap';

    const accentBar = document.createElement('span');
    accentBar.className = 'category-accent-bar';
    accentBar.setAttribute('aria-hidden', 'true');

    const heading = document.createElement('h2');
    heading.className = 'category-title';
    heading.id = `heading-${category.id}`;
    heading.textContent = category.title;

    titleWrap.append(accentBar, heading);

    const count = document.createElement('span');
    count.className = 'category-count';
    count.textContent = `${category.products.length} productos`;

    header.append(titleWrap, count);

    const grid = document.createElement('div');
    grid.className = 'product-grid';

    category.products.forEach((product) => {
      grid.appendChild(createProductCard(product, category.badgeLabel));
    });

    section.append(header, grid);
    fragment.appendChild(section);
  });

  container.appendChild(fragment);
}

/**
 * Configura enlaces globales (WhatsApp general y año del footer).
 */
function initGlobalLinks() {
  const generalWaUrl = buildWhatsAppUrl(CONFIG.generalWhatsappMessage);
  document.querySelectorAll('[data-whatsapp-general]').forEach((el) => {
    el.href = generalWaUrl;
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();
  initGlobalLinks();
});
