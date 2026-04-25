const zoneSelect = document.getElementById('zone');
const motifSelect = document.getElementById('motif');
const typeSelect = document.getElementById('type-vetement');
const btnAppliquer = document.getElementById('btn-appliquer');
const summaryList = document.getElementById('summary-list');

function createSVGForMotif(motif) {
  if (motif === 'stripes') {
    return `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="gradStripes" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ff5c7a" />
            <stop offset="50%" stop-color="#ffb86c" />
            <stop offset="100%" stop-color="#4dd0ff" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#gradStripes)" />
        <rect width="100" height="100"
          fill="url(#patternStripes)" opacity="0.4" />
      </svg>
    `;
  }

  if (motif === 'rings') {
    return `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <radialGradient id="gradRings" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#4dd0ff" />
            <stop offset="100%" stop-color="#050509" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#gradRings)" />
        <circle cx="50" cy="50" r="18" fill="none" stroke="#ff5c7a" stroke-width="2" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="#ffb86c" stroke-width="2" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="#4dd0ff" stroke-width="2" />
      </svg>
    `;
  }

  if (motif === 'grid') {
    return `
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect width="100" height="100" fill="#151528" />
        <g stroke="#4dd0ff" stroke-width="0.5" opacity="0.7">
          ${Array.from({ length: 10 }).map((_, i) => {
            const pos = (i + 1) * 9;
            return `
              <line x1="${pos}" y1="0" x2="${pos}" y2="100" />
              <line x1="0" y1="${pos}" x2="100" y2="${pos}" />
            `;
          }).join('')}
        </g>
      </svg>
    `;
  }

  return '';
}

btnAppliquer.addEventListener('click', () => {
  const zone = zoneSelect.value;
  const motif = motifSelect.value;
  const type = typeSelect.value;

  const overlay = document.querySelector(`.overlay-zone[data-zone="${zone}"]`);
  if (!overlay) return;

  overlay.innerHTML = createSVGForMotif(motif);

  const li = document.createElement('li');
  li.textContent = `${type} – ${zone.replace('-', ' ')} : ${motif}`;
  summaryList.appendChild(li);
});
