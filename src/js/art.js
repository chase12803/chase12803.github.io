/**
 * Bespoke Cubist SVG Artworks & Restrained Motion Controllers
 *
 * Each plane's abstract geometry maps directly to the work:
 * - shannon : Concentric odd cycle graphs C_7, C_11, C_13, C_15 (slow counter-rotation)
 * - mqp     : Exact 3D hypercube projection (preserved verbatim)
 * - uccs    : Fractured symmetric graph with counterexample cut
 * - minds   : Geometric "Mind's Eye" whose iris/pupil smoothly tracks the cursor
 * - studio  : Hopper-inspired architectural window & diagonal shaft of light
 * - about   : Minimal Cubist corner geometry
 */

function cyclePoints(n, cx, cy, r, offsetRad = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = offsetRad + (i * 2 * Math.PI) / n;
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  }
  return pts;
}

function buildShannonSvg() {
  const cx = 185;
  const cy = 225;
  const cycles = [
    { n: 15, r: 152, stroke: '#0A0A0C', width: 1.35, nodeR: 3.4, fill: 'none', id: 'cycle-15', accent: '#0A0A0C' },
    { n: 13, r: 118, stroke: '#0A0A0C', width: 1.6,  nodeR: 3.8, fill: 'rgba(250,249,245,0.42)', id: 'cycle-13', accent: '#38B6FF' },
    { n: 11, r: 84,  stroke: '#0A0A0C', width: 1.85, nodeR: 4.2, fill: 'rgba(56,182,255,0.28)', id: 'cycle-11', accent: '#FAF9F5' },
    { n: 7,  r: 50,  stroke: '#0A0A0C', width: 2.2,  nodeR: 4.8, fill: '#FAF9F5', id: 'cycle-7', accent: '#00A86B' }
  ];

  const ringsMarkup = cycles.map((c) => {
    const pts = cyclePoints(c.n, cx, cy, c.r);
    const poly = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const nodes = pts.map((p, idx) => {
      // Highlight a maximal independent-set-style alternating subset of vertices
      const isIndep = idx % 2 === 0 && idx < c.n - 1;
      const fill = isIndep ? c.accent : '#0A0A0C';
      return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${isIndep ? c.nodeR + 1 : c.nodeR * 0.78}" fill="${fill}" stroke="#0A0A0C" stroke-width="1.2"/>`;
    }).join('');

    return `
      <g class="shannon-ring" data-ring="${c.id}" style="transform-origin:${cx}px ${cy}px">
        <polygon points="${poly}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="${c.width}" stroke-linejoin="miter"/>
        ${nodes}
      </g>
    `;
  }).join('');

  return `
    <svg class="art-svg" viewBox="0 0 360 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <!-- Cubist background tonal split -->
      <polygon points="0,335 235,165 360,255 360,560 0,560" fill="#0A0A0C" opacity="0.065"/>
      <polygon points="0,0 165,0 85,205 0,165" fill="#FAF9F5" opacity="0.32"/>
      <!-- Concentric odd cycles C_15 -> C_13 -> C_11 -> C_7 -->
      ${ringsMarkup}
      <!-- Center focal point -->
      <circle cx="${cx}" cy="${cy}" r="11" fill="#0A0A0C"/>
      <circle cx="${cx}" cy="${cy}" r="4" fill="#FFE01B"/>
    </svg>
  `;
}

function buildMqpSvg() {
  // Exact 3D hypercube art preserved verbatim per user preference
  return `
    <svg class="art-svg" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <polygon points="360,0 600,0 600,320 430,320" fill="#0A0A0C"/>
      <polygon points="410,48 535,78 515,215 390,185" fill="#00A86B" stroke="#FAF9F5" stroke-width="2"/>
      <polygon points="355,95 470,122 450,248 335,220" fill="none" stroke="#FFE01B" stroke-width="2.5"/>
      <line x1="410" y1="48" x2="355" y2="95" stroke="#FAF9F5" stroke-width="1.5"/>
      <line x1="535" y1="78" x2="470" y2="122" stroke="#FAF9F5" stroke-width="1.5"/>
      <line x1="515" y1="215" x2="450" y2="248" stroke="#FAF9F5" stroke-width="1.5"/>
      <line x1="390" y1="185" x2="335" y2="220" stroke="#FAF9F5" stroke-width="1.5"/>
    </svg>
  `;
}

function buildUccsSvg() {
  return `
    <svg class="art-svg" viewBox="0 0 320 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <!-- Cubist paper wedge behind graph -->
      <polygon points="150,0 320,0 270,170 120,130" fill="#FAF9F5" stroke="#0A0A0C" stroke-width="1.8"/>
      <!-- Left half of symmetric graph -->
      <g class="uccs-left">
        <line x1="168" y1="46" x2="150" y2="112" stroke="#0A0A0C" stroke-width="2"/>
        <line x1="168" y1="46" x2="215" y2="62" stroke="#0A0A0C" stroke-width="2"/>
        <line x1="150" y1="112" x2="205" y2="128" stroke="#0A0A0C" stroke-width="2"/>
        <circle cx="168" cy="46" r="6" fill="#0A0A0C"/>
        <circle cx="150" cy="112" r="6" fill="#0A0A0C"/>
      </g>
      <!-- Fractured counterexample half (shifts subtly) -->
      <g class="uccs-right" style="transform-origin:245px 95px">
        <line x1="234" y1="40" x2="284" y2="68" stroke="#0A0A0C" stroke-width="2"/>
        <line x1="284" y1="68" x2="262" y2="132" stroke="#0A0A0C" stroke-width="2"/>
        <line x1="234" y1="40" x2="262" y2="132" stroke="#0A0A0C" stroke-width="1.6" stroke-dasharray="4 3"/>
        <circle cx="284" cy="68" r="6" fill="#38B6FF" stroke="#0A0A0C" stroke-width="1.6"/>
        <circle cx="262" cy="132" r="6" fill="#0A0A0C"/>
        <!-- Highlighted counterexample node -->
        <circle cx="234" cy="40" r="10.5" fill="#FFE01B" stroke="#0A0A0C" stroke-width="2"/>
      </g>
      <!-- Sharp diagonal falsification cut -->
      <line x1="242" y1="6" x2="196" y2="162" stroke="#0A0A0C" stroke-width="2.2"/>
    </svg>
  `;
}

function buildMindsEyeSvg() {
  return `
    <svg class="art-svg minds-eye-svg" viewBox="0 0 360 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <clipPath id="mindsEyeAperture">
          <path d="M 118 96 Q 222 24 326 96 Q 222 168 118 96 Z"/>
        </clipPath>
      </defs>

      <!-- Subtle Cubist geometric backdrop planes -->
      <polygon points="180,0 360,0 360,150 230,180" fill="#FAF9F5" opacity="0.06"/>
      <line x1="95" y1="96" x2="348" y2="96" stroke="#38B6FF" stroke-width="1" stroke-dasharray="3 5" opacity="0.45"/>
      <line x1="222" y1="14" x2="222" y2="178" stroke="#00A86B" stroke-width="1" stroke-dasharray="3 5" opacity="0.45"/>

      <!-- Outer Kahlo-meets-Picasso geometric eye frame -->
      <path d="M 118 96 Q 222 24 326 96 Q 222 168 118 96 Z" fill="#FAF9F5" stroke="#38B6FF" stroke-width="2.2"/>

      <!-- Clipped moving iris + pupil that tracks the cursor -->
      <g clip-path="url(#mindsEyeAperture)">
        <!-- Cubist shadow facet inside sclera -->
        <polygon points="222,20 330,20 330,170 250,170" fill="#0A0A0C" opacity="0.08"/>
        <g id="mindsEyeIris" style="transform-origin:222px 96px">
          <circle cx="222" cy="96" r="34" fill="#38B6FF" stroke="#0A0A0C" stroke-width="2"/>
          <!-- Split emerald Cubist iris sector -->
          <path d="M 222 96 L 222 62 A 34 34 0 0 1 256 96 Z" fill="#00A86B"/>
          <circle cx="222" cy="96" r="18" fill="#0A0A0C"/>
          <!-- Geometric yellow spark -->
          <rect x="216" y="88" width="9" height="9" fill="#FFE01B" transform="rotate(15 220 92)"/>
        </g>
      </g>

      <!-- Crisp geometric eyelid outline & brow tick -->
      <path d="M 118 96 Q 222 24 326 96 Q 222 168 118 96 Z" fill="none" stroke="#FAF9F5" stroke-width="1.5"/>
      <line x1="158" y1="36" x2="286" y2="36" stroke="#FFE01B" stroke-width="2"/>
    </svg>
  `;
}

function buildStudioSvg() {
  return `
    <svg class="art-svg" viewBox="0 0 280 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <!-- Quiet sunlit horizon plane (yellow ground beneath cerulean sky) -->
      <polygon points="0,168 280,152 280,320 0,320" fill="#FFE01B"/>
      <!-- Subtle viridian distant ridge -->
      <polygon points="0,168 125,148 280,152 280,164 0,174" fill="#00A86B"/>
      <!-- Long diagonal De Chirico / Wyeth cast shadow -->
      <polygon class="studio-arch-shadow" points="102,174 218,166 280,228 280,296 170,296" fill="#0A0A0C" opacity="0.22"/>
      <!-- Stark obsidian architectural archway -->
      <path d="M 102 174 L 102 44 L 218 44 L 218 166 L 190 168 L 190 104 A 30 30 0 0 0 130 104 L 130 172 Z" fill="#0A0A0C"/>
      <!-- Crisp paper-white interior void framed by the arch -->
      <path d="M 130 172 L 130 104 A 30 30 0 0 1 190 104 L 190 168 Z" fill="#FAF9F5"/>
      <!-- Small stark white sun disk high above the arch -->
      <circle cx="72" cy="64" r="14" fill="#FAF9F5" stroke="#0A0A0C" stroke-width="1.8"/>
    </svg>
  `;
}

function buildAboutSvg() {
  return `
    <svg class="art-svg" viewBox="0 0 260 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <polygon points="150,0 260,0 260,120" fill="#FFE01B"/>
      <line x1="150" y1="0" x2="260" y2="120" stroke="#0A0A0C" stroke-width="2"/>
      <rect x="206" y="22" width="28" height="28" fill="#0A0A0C"/>
    </svg>
  `;
}

export function getPlaneArt(artKey) {
  switch (artKey) {
    case 'shannon': return buildShannonSvg();
    case 'mqp': return buildMqpSvg();
    case 'uccs': return buildUccsSvg();
    case 'minds': return buildMindsEyeSvg();
    case 'studio': return buildStudioSvg();
    case 'about': return buildAboutSvg();
    default: return '';
  }
}

/**
 * Starts subtle, GPU-friendly motion for the homepage Cubist artworks:
 * - Mind's Eye iris smoothly tracks the cursor
 * - Concentric Shannon cycles C_7..C_15 slowly counter-rotate
 * - UCCS fractured counterexample half gently breathes
 */
export function initArtMotion() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const irisEl = document.getElementById('mindsEyeIris');
  const eyeSvg = document.querySelector('.minds-eye-svg');
  const shannonRings = Array.from(document.querySelectorAll('.shannon-ring'));
  const shannonPlane = document.querySelector('.p-shannon');
  const uccsRight = document.querySelector('.uccs-right');
  const studioShadow = document.querySelector('.studio-arch-shadow');

  let shannonHovered = false;
  if (shannonPlane) {
    shannonPlane.addEventListener('mouseenter', () => { shannonHovered = true; });
    shannonPlane.addEventListener('mouseleave', () => { shannonHovered = false; });
  }

  // Cursor state for Mind's Eye tracking
  let targetEyeX = 0;
  let targetEyeY = 0;
  let currEyeX = 0;
  let currEyeY = 0;

  window.addEventListener('mousemove', (e) => {
    if (!eyeSvg) return;
    const rect = eyeSvg.getBoundingClientRect();
    // Eye center in SVG coords is (222/360, 96/260)
    const eyeScreenX = rect.left + rect.width * (222 / 360);
    const eyeScreenY = rect.top + rect.height * (96 / 260);
    const dx = e.clientX - eyeScreenX;
    const dy = e.clientY - eyeScreenY;
    const dist = Math.hypot(dx, dy) || 1;
    const angle = Math.atan2(dy, dx);
    // Max travel inside sclera: 26px horizontal, 13px vertical (elliptical)
    const intensity = Math.min(1, dist / 260);
    targetEyeX = Math.cos(angle) * 24 * intensity;
    targetEyeY = Math.sin(angle) * 12 * intensity;
  });

  window.addEventListener('mouseleave', () => {
    targetEyeX = 0;
    targetEyeY = 0;
  });

  if (reducedMotion) return;

  const ringAngles = shannonRings.map(() => 0);
  const ringSpeeds = [0.045, -0.065, 0.09, -0.125]; // C_15, C_13, C_11, C_7
  let t = 0;

  function tick() {
    t += 0.014;

    // 1. Smoothly ease Mind's Eye iris toward cursor
    if (irisEl) {
      currEyeX += (targetEyeX - currEyeX) * 0.11;
      currEyeY += (targetEyeY - currEyeY) * 0.11;
      irisEl.style.transform = `translate(${currEyeX.toFixed(2)}px, ${currEyeY.toFixed(2)}px)`;
    }

    // 2. Slow counter-rotation of concentric odd cycles C_7..C_15
    const mult = shannonHovered ? 2.6 : 1.0;
    for (let i = 0; i < shannonRings.length; i++) {
      ringAngles[i] = (ringAngles[i] + ringSpeeds[i] * mult) % 360;
      shannonRings[i].style.transform = `rotate(${ringAngles[i].toFixed(3)}deg)`;
    }

    // 3. Subtle breathing fracture on UCCS graph
    if (uccsRight) {
      const shift = Math.sin(t * 0.9) * 2.2;
      uccsRight.style.transform = `translate(${shift.toFixed(2)}px, ${(-shift * 0.6).toFixed(2)}px)`;
    }

    // 4. Slow shifting cast shadow beneath the Studio archway
    if (studioShadow) {
      const skew = Math.sin(t * 0.55) * 2.5;
      studioShadow.style.transformOrigin = '160px 170px';
      studioShadow.style.transform = `skewX(${skew.toFixed(2)}deg)`;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}
