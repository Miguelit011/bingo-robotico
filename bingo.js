/* Bingo Robótico: iconos compartidos por el bombo y los cartones */
(function (root) {
  const D = '#1b1f3b', BL = '#4a7bf7', SKY = '#9fd8ff', PALE = '#bfe6ff', Y = '#ffc93c',
    R = '#ff5a5f', G = '#3ddc97', GR = '#c9cfdf', GD = '#8a93ad', W = '#ffffff', O = '#ff9f1c', LT = '#eef1f8';

  const keys = () => {
    let s = '';
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++)
      s += `<rect x="${14 + i * 10.6}" y="${35 + r * 11}" width="8" height="8" rx="1.5" fill="${W}" stroke-width="2.5"/>`;
    return s + `<rect x="28" y="58" width="44" height="8" rx="2" fill="${W}" stroke-width="2.5"/>`;
  };
  const gear = () => {
    let s = '';
    for (let i = 0; i < 8; i++) s += `<rect x="43" y="11" width="14" height="18" rx="2" fill="${GD}" transform="rotate(${i * 45} 50 50)"/>`;
    return s + `<circle cx="50" cy="50" r="28" fill="${GD}"/><circle cx="50" cy="50" r="10" fill="${W}"/>`;
  };
  const chipPins = () => {
    let s = '';
    for (const p of [33, 44, 56, 67])
      s += `<path d="M${p} 26V13M${p} 74v13M26 ${p}H13M74 ${p}h13"/>`;
    return s;
  };
  const spokes = () => {
    let s = '';
    for (let i = 0; i < 5; i++) {
      const a = (i * 72 - 90) * Math.PI / 180;
      s += `<path d="M${(50 + 7 * Math.cos(a)).toFixed(1)} ${(50 + 7 * Math.sin(a)).toFixed(1)}L${(50 + 22 * Math.cos(a)).toFixed(1)} ${(50 + 22 * Math.sin(a)).toFixed(1)}" stroke-width="3.5"/>`;
    }
    return s;
  };
  const block = (dy, w, c) =>
    `<path transform="translate(0 ${dy})" d="M14 14h12l4 5h10l4-5h${w - 44}v22H44l-4 5H30l-4-5H14z" fill="${c}"/>` +
    `<rect x="50" y="${dy + 22}" width="${w - 52}" height="6" rx="3" fill="${W}" stroke="none" opacity=".85"/>`;
  const cloud = () => {
    const sh = `<circle cx="33" cy="58" r="16"/><circle cx="52" cy="44" r="21"/><circle cx="70" cy="59" r="15"/><rect x="33" y="52" width="37" height="22"/>`;
    return `<g stroke="${D}" stroke-width="8" fill="${D}">${sh}</g><g stroke="none" fill="${W}">${sh}</g>` +
      `<path d="M38 52a12 12 0 0 1 12-12" fill="none" stroke="${PALE}" stroke-width="4"/>`;
  };

  const ICONS = [
    { id: 'robot', name: 'Robot', tip: 'Una máquina que sigue las órdenes que le damos.', c: BL,
      svg: `<path d="M50 14v10"/><circle cx="50" cy="11" r="5" fill="${R}"/><rect x="16" y="36" width="9" height="15" rx="3" fill="${Y}"/><rect x="75" y="36" width="9" height="15" rx="3" fill="${Y}"/><rect x="24" y="24" width="52" height="38" rx="10" fill="${SKY}"/><circle cx="39" cy="41" r="7" fill="${W}"/><circle cx="61" cy="41" r="7" fill="${W}"/><circle cx="39" cy="41" r="3" fill="${D}"/><circle cx="61" cy="41" r="3" fill="${D}"/><path d="M40 53h20"/><rect x="31" y="65" width="38" height="25" rx="6" fill="${BL}"/><circle cx="50" cy="77" r="5" fill="${Y}"/>` },
    { id: 'ordenador', name: 'Ordenador', tip: 'Donde escribimos los programas.', c: BL,
      svg: `<path d="M42 68l-4 14h24l-4-14z" fill="${GR}"/><rect x="28" y="82" width="44" height="7" rx="3" fill="${GD}"/><rect x="12" y="16" width="76" height="52" rx="6" fill="${BL}"/><rect x="19" y="23" width="62" height="38" rx="2" fill="${PALE}"/><path d="M27 52l13-15M35 55l10-11" stroke="${W}" stroke-width="5"/>` },
    { id: 'raton', name: 'Ratón', tip: 'Sirve para mover la flecha por la pantalla.', c: GD,
      svg: `<path d="M50 22C50 12 64 14 66 4" fill="none"/><rect x="28" y="22" width="44" height="68" rx="22" fill="${LT}"/><path d="M50 22v26M28 48h44"/><rect x="46" y="29" width="8" height="13" rx="4" fill="${R}"/>` },
    { id: 'teclado', name: 'Teclado', tip: 'Tiene teclas para escribir letras y números.', c: GD,
      svg: `<rect x="8" y="28" width="84" height="44" rx="6" fill="${GR}"/>${keys()}` },
    { id: 'bombilla', name: 'Bombilla', tip: 'Da luz cuando le llega la electricidad.', c: Y,
      svg: `<path d="M50 10A26 26 0 0 0 35 57c4 3 5 7 5 11h20c0-4 1-8 5-11A26 26 0 0 0 50 10z" fill="#ffe066"/><path d="M43 50l4-10 3 8 3-8 4 10" fill="none" stroke-width="3"/><rect x="38" y="68" width="24" height="8" rx="2" fill="${GR}"/><rect x="40" y="76" width="20" height="8" rx="2" fill="${GR}"/><path d="M45 84h10l-2 6h-6z" fill="${GD}"/>` },
    { id: 'pila', name: 'Pila', tip: 'Guarda energía para que funcionen los aparatos.', c: G,
      svg: `<rect x="41" y="10" width="18" height="10" rx="2" fill="${GR}"/><rect x="28" y="19" width="44" height="72" rx="7" fill="${G}"/><path d="M50 31v16M42 39h16M42 74h16" stroke="${W}" stroke-width="6"/>` },
    { id: 'engranaje', name: 'Engranaje', tip: 'Ruedas con dientes que se mueven juntas.', c: GD,
      svg: gear() },
    { id: 'enchufe', name: 'Enchufe', tip: 'Conecta un aparato a la electricidad.', c: R,
      svg: `<path d="M50 72v8c0 8 10 6 10 14" fill="none"/><rect x="35" y="9" width="8" height="21" rx="2" fill="${GR}"/><rect x="57" y="9" width="8" height="21" rx="2" fill="${GR}"/><path d="M28 28h44v22a22 22 0 0 1-44 0z" fill="${R}"/>` },
    { id: 'chip', name: 'Chip', tip: 'El cerebro diminuto de las máquinas.', c: G,
      svg: `${chipPins()}<rect x="26" y="26" width="48" height="48" rx="5" fill="${D}"/><rect x="38" y="38" width="24" height="24" rx="3" fill="${G}" stroke="none"/>` },
    { id: 'tablet', name: 'Tablet', tip: 'Un ordenador plano que se maneja con el dedo.', c: D,
      svg: `<rect x="20" y="9" width="60" height="82" rx="8" fill="${D}"/><rect x="26" y="16" width="48" height="62" rx="2" fill="${PALE}" stroke-width="2"/><g stroke-width="2.5"><rect x="31" y="22" width="10" height="10" rx="2" fill="${R}"/><rect x="45" y="22" width="10" height="10" rx="2" fill="${Y}"/><rect x="59" y="22" width="10" height="10" rx="2" fill="${G}"/><rect x="31" y="37" width="10" height="10" rx="2" fill="${BL}"/><rect x="45" y="37" width="10" height="10" rx="2" fill="${O}"/></g><circle cx="50" cy="85" r="2.5" fill="${W}" stroke="none"/>` },
    { id: 'movil', name: 'Móvil', tip: 'Un teléfono que también es un ordenador.', c: D,
      svg: `<rect x="31" y="7" width="38" height="86" rx="9" fill="${D}"/><rect x="36" y="16" width="28" height="62" rx="2" fill="${W}" stroke-width="2"/><path d="M40 24h16a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-10l-6 4z" fill="${G}" stroke-width="2.5"/><path d="M60 46H44a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h10l6 4z" fill="${SKY}" stroke-width="2.5"/><circle cx="50" cy="85" r="3" fill="${W}" stroke="none"/>` },
    { id: 'auriculares', name: 'Auriculares', tip: 'Para escuchar sonidos sin molestar a nadie.', c: R,
      svg: `<path d="M20 62V48a30 30 0 0 1 60 0v14" fill="none" stroke-width="8"/><rect x="11" y="54" width="19" height="31" rx="8" fill="${R}"/><rect x="70" y="54" width="19" height="31" rx="8" fill="${R}"/>` },
    { id: 'camara', name: 'Cámara', tip: 'Hace fotos y vídeos. ¡Algunos robots ven con ella!', c: GD,
      svg: `<path d="M34 31l6-11h20l6 11z" fill="${GR}"/><rect x="12" y="30" width="76" height="52" rx="8" fill="${GD}"/><circle cx="50" cy="56" r="17" fill="${D}"/><circle cx="50" cy="56" r="9" fill="${BL}"/><circle cx="46" cy="52" r="3" fill="${W}" stroke="none"/><rect x="71" y="36" width="10" height="6" rx="2" fill="${Y}" stroke-width="2"/>` },
    { id: 'dron', name: 'Dron', tip: 'Un robot que vuela con hélices.', c: R,
      svg: `<path d="M24 30l52 40M76 30L24 70" stroke-width="6"/><g fill="${SKY}"><ellipse cx="24" cy="28" rx="17" ry="6"/><ellipse cx="76" cy="28" rx="17" ry="6"/><ellipse cx="24" cy="70" rx="17" ry="6"/><ellipse cx="76" cy="70" rx="17" ry="6"/></g><rect x="36" y="39" width="28" height="22" rx="7" fill="${R}"/><circle cx="50" cy="50" r="4" fill="${W}" stroke-width="2.5"/>` },
    { id: 'cohete', name: 'Cohete', tip: 'Viaja al espacio a toda velocidad.', c: R,
      svg: `<path d="M40 66h20l-4 12-6 13-6-13z" fill="${Y}"/><path d="M33 44L16 72h17zM67 44l17 28H67z" fill="${R}"/><path d="M50 8c14 10 20 30 18 58H32C30 38 36 18 50 8z" fill="${LT}"/><circle cx="50" cy="35" r="8" fill="${BL}"/>` },
    { id: 'satelite', name: 'Satélite', tip: 'Da vueltas a la Tierra y envía señales.', c: BL,
      svg: `<g transform="rotate(-30 50 50)"><path d="M28 50h44"/><rect x="5" y="40" width="27" height="20" fill="${BL}"/><path d="M14 40v20M23 40v20M5 50h27" stroke-width="2"/><rect x="68" y="40" width="27" height="20" fill="${BL}"/><path d="M77 40v20M86 40v20M68 50h27" stroke-width="2"/><path d="M50 38V28"/><circle cx="50" cy="24" r="5" fill="${R}"/><rect x="39" y="37" width="22" height="26" rx="3" fill="${Y}"/></g>` },
    { id: 'wifi', name: 'Wifi', tip: 'Conecta aparatos a internet sin cables.', c: BL,
      svg: `<g fill="none" stroke="${BL}" stroke-width="10"><path d="M16 44a48 48 0 0 1 68 0"/><path d="M27.4 55.4a32 32 0 0 1 45.2 0"/><path d="M38.7 66.7a16 16 0 0 1 22.6 0"/></g><circle cx="50" cy="80" r="7" fill="${BL}" stroke="none"/>` },
    { id: 'iman', name: 'Imán', tip: 'Atrae cosas de hierro como por arte de magia.', c: R,
      svg: `<g fill="none" stroke-linecap="butt"><path d="M28 17v37a22 22 0 0 0 44 0V17" stroke-width="23"/><path d="M28 19v35a22 22 0 0 0 44 0V19" stroke="${R}" stroke-width="15"/><path d="M28 19v13M72 19v13" stroke="${GR}" stroke-width="15"/><path d="M20 32h16M64 32h16" stroke-width="3"/></g>` },
    { id: 'rueda', name: 'Rueda', tip: 'Gira para que el robot pueda moverse.', c: D,
      svg: `<circle cx="50" cy="50" r="38" fill="${D}"/><circle cx="50" cy="50" r="23" fill="${GR}"/>${spokes()}<circle cx="50" cy="50" r="7" fill="${Y}"/>` },
    { id: 'tornillo', name: 'Tornillo', tip: 'Sujeta las piezas para que no se suelten.', c: GD,
      svg: `<path d="M38 26h24v50L50 92 38 76z" fill="${GR}"/><path d="M38 38l24-6M38 49l24-6M38 60l24-6M38 71l24-6" stroke-width="3"/><rect x="26" y="12" width="48" height="15" rx="5" fill="${GD}"/>` },
    { id: 'lupa', name: 'Lupa', tip: 'Hace que las cosas pequeñas se vean grandes.', c: R,
      svg: `<path d="M62 62l24 24" stroke-width="14"/><path d="M62 62l24 24" stroke="${R}" stroke-width="7"/><circle cx="42" cy="42" r="26" fill="${PALE}" stroke-width="6"/><path d="M28 38a15 15 0 0 1 10-11" fill="none" stroke="${W}" stroke-width="5"/>` },
    { id: 'codigo', name: 'Código', tip: 'Las instrucciones escritas que entiende el ordenador.', c: G,
      svg: `<rect x="10" y="18" width="80" height="64" rx="10" fill="${D}"/><path d="M36 36L24 50l12 14M64 36l12 14-12 14" fill="none" stroke="${G}" stroke-width="7"/><path d="M55 32L45 68" stroke="${Y}" stroke-width="7"/>` },
    { id: 'bucle', name: 'Bucle', tip: 'Repetir las mismas órdenes muchas veces.', c: O,
      svg: `<path d="M64 25.8A28 28 0 1 0 78 50" fill="none" stroke-width="16"/><path d="M64 25.8A28 28 0 1 0 78 50" fill="none" stroke="${O}" stroke-width="9"/><path d="M78 33l-13 19h26z" fill="${O}" stroke-width="3.5"/>` },
    { id: 'flecha', name: 'Flecha', tip: 'Una orden para avanzar o girar.', c: G,
      svg: `<path d="M12 38h42V20l34 30-34 30V62H12z" fill="${G}"/>` },
    { id: 'nube', name: 'Nube', tip: 'Guardar cosas en internet, no en tu aparato.', c: SKY,
      svg: cloud() },
    { id: 'mando', name: 'Mando', tip: 'Sirve para jugar o para controlar un robot.', c: GD,
      svg: `<path d="M30 32h40c10 0 16 8 18 20l3 15c1 8-8 12-14 6l-9-10H32l-9 10c-6 6-15 2-14-6l3-15c2-12 8-20 18-20z" fill="${GD}"/><path d="M27 45h6v-6h6v6h6v6h-6v6h-6v-6h-6z" fill="${D}" stroke-width="0"/><circle cx="63" cy="45" r="5" fill="${R}" stroke-width="2.5"/><circle cx="73" cy="53" r="5" fill="${Y}" stroke-width="2.5"/>` },
    { id: 'brazo', name: 'Brazo robótico', tip: 'Un brazo mecánico que coge y mueve cosas.', c: Y,
      svg: `<path d="M66 30l15-5 4 9M66 30l9 11 9-2" fill="none" stroke-width="5"/><path d="M40 80L34 48l32-18" fill="none" stroke-width="15"/><path d="M40 80L34 48l32-18" fill="none" stroke="${Y}" stroke-width="8"/><rect x="18" y="80" width="44" height="11" rx="3" fill="${GD}"/><circle cx="40" cy="79" r="7" fill="${GR}"/><circle cx="34" cy="48" r="7" fill="${GR}"/><circle cx="66" cy="30" r="6" fill="${GR}"/>` },
    { id: 'semaforo', name: 'Semáforo', tip: 'Si está en rojo, para; si está en verde, sigue.', c: R,
      svg: `<rect x="46" y="82" width="8" height="12" fill="${GD}"/><rect x="33" y="6" width="34" height="78" rx="11" fill="${D}"/><circle cx="50" cy="23" r="9" fill="${R}" stroke="none"/><circle cx="50" cy="45" r="9" fill="${Y}" stroke="none"/><circle cx="50" cy="67" r="9" fill="${G}" stroke="none"/>` },
    { id: 'llave', name: 'Llave inglesa', tip: 'Herramienta para apretar tuercas al montar.', c: GD,
      svg: `<g transform="rotate(45 50 50)"><rect x="43" y="36" width="14" height="52" rx="7" fill="${GR}"/><path d="M44 7v19h12V7A18 18 0 1 1 44 7z" fill="${GR}"/></g>` },
    { id: 'altavoz', name: 'Altavoz', tip: 'Por donde salen la música y los sonidos.', c: BL,
      svg: `<path d="M16 39h15l21-16v54L31 61H16z" fill="${BL}"/><path d="M62 38a16 16 0 0 1 0 24M71 28a30 30 0 0 1 0 44" fill="none" stroke-width="6"/>` },
    { id: 'pendrive', name: 'Pendrive', tip: 'Una memoria pequeña para llevar archivos.', c: R,
      svg: `<g transform="rotate(18 50 50)"><rect x="38" y="10" width="24" height="26" fill="${GR}"/><rect x="43" y="17" width="5" height="5" fill="${D}" stroke="none"/><rect x="52" y="17" width="5" height="5" fill="${D}" stroke="none"/><rect x="30" y="33" width="40" height="58" rx="8" fill="${R}"/><circle cx="50" cy="70" r="6" fill="${W}" stroke-width="3"/></g>` },
    { id: 'bloques', name: 'Bloques', tip: 'Piezas de colores que se encajan para programar.', c: O,
      svg: `${block(54, 74, G)}${block(27, 66, BL)}${block(0, 82, O)}` },
  ];

  const wrap = (ic, cls) =>
    `<svg class="${cls || ''}" viewBox="0 0 100 100" aria-hidden="true"><g stroke="${D}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${ic.svg}</g></svg>`;

  /* Cartones deterministas: el cartón nº N siempre es el mismo */
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function makeCards(count, size) {
    const per = size * size, rand = rng(size === 3 ? 2024 : 4096), seen = new Set(), out = [];
    while (out.length < count) {
      const idx = ICONS.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      const pick = idx.slice(0, per);
      const key = [...pick].sort((a, b) => a - b).join(',');
      if (!seen.has(key)) { seen.add(key); out.push(pick); }
    }
    return out;
  }

  root.BINGO = { ICONS, wrap, makeCards };
})(typeof window !== 'undefined' ? window : globalThis);
