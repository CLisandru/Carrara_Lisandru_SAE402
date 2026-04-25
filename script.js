// --- Sélection des éléments principaux ---
const zoneButtons = document.querySelectorAll('.zone-btn');
const quickColors = document.querySelectorAll('.color');
const productImg = document.getElementById('product-img');
const productItems = document.querySelectorAll('.product-item');

let activeZoneId = 'zone1'; // zone active par défaut

// --- Gestion des zones via boutons ---
zoneButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    zoneButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeZoneId = btn.dataset.zone;
  });
});

// --- Appliquer une couleur à toutes les formes d'une zone ---
function applyColorToZone(zone, color) {
  document.querySelectorAll('.' + zone).forEach(path => {
    path.setAttribute('fill', color);
  });
}

// --- Couleurs rapides ---
quickColors.forEach(colorEl => {
  colorEl.addEventListener('click', () => {
    const hex = colorEl.dataset.hex;
    applyColorToZone(activeZoneId, hex);

    const pickerInput = document.getElementById('color-picker');
    if (pickerInput && pickerInput.jscolor) {
      pickerInput.jscolor.fromString(hex);
    }
  });
});

// --- Color picker (jscolor) ---
function changeColor(picker) {
  const hex = '#' + picker.toString();
  applyColorToZone(activeZoneId, hex);
}
window.changeColor = changeColor;

// --- Clic direct sur les zones du SVG ---
document.querySelectorAll('.zone1').forEach(el => {
  el.addEventListener('click', () => setActiveZoneFromSVG('zone1'));
});
document.querySelectorAll('.zone2').forEach(el => {
  el.addEventListener('click', () => setActiveZoneFromSVG('zone2'));
});
document.querySelectorAll('.zone3').forEach(el => {
  el.addEventListener('click', () => setActiveZoneFromSVG('zone3'));
});

function setActiveZoneFromSVG(zoneId) {
  activeZoneId = zoneId;
  zoneButtons.forEach(b => {
    b.classList.toggle('active', b.dataset.zone === zoneId);
  });
}

// --- Changement de produit ---
productItems.forEach(item => {
  item.addEventListener('click', () => {
    productItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const imgSrc = item.dataset.img;
    if (imgSrc) {
      productImg.src = imgSrc;
    }
  });
});

// --- Affichage des SVG selon le produit sélectionné ---

function showSVGForProduct(productIndex) {
  // cacher tous les SVG
  document.querySelectorAll('svg[id^="product-svg"]').forEach(svg => {
    svg.style.display = 'none';
  });

  // afficher seulement ceux du modèle choisi
  document.querySelectorAll('.model-' + productIndex).forEach(svg => {
    svg.style.display = 'block';
  });
}

// Appel automatique au clic sur un produit
productItems.forEach(item => {
  item.addEventListener('click', () => {
    const productIndex = item.dataset.product;
    showSVGForProduct(productIndex);
  });
});

// Afficher le modèle 0 au chargement
showSVGForProduct(0);


// --- Sélection automatique du modèle via l'URL ---
function getModelFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('model'); // "0", "1" ou "2"
}

const modelFromURL = getModelFromURL();
if (modelFromURL !== null) {
  // Sélectionne le bon produit dans la liste
  const item = document.querySelector(`.product-item[data-product="${modelFromURL}"]`);
  if (item) {
    item.click(); // déclenche l'affichage de l'image + SVG
  }
}
