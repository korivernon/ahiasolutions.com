/* The market: print-fabric patterns, one stall per service, and the hero scene. Everything is drawn here as SVG. */
(function () {
  'use strict';
  const INK = '#17110d', WOOD = '#8a4b1f', WOOD2 = '#6d3815', SHADE = 'rgba(23,17,13,.28)';
  const PRINTS = ['kente', 'rings', 'zigzag'];

  // Referenced by every drawing on the page, so it goes in once.
  const defs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<pattern id="kente" width="48" height="48" patternUnits="userSpaceOnUse"><path fill="#f0611a" d="M0 0h48v48H0z"/><path fill="#ffd23f" d="M0 0h24v6H0zM0 12h24v6H0zM24 24h6v24h-6zM36 24h6v24h-6z"/><path fill="#c8102e" d="M24 0h24v24H24z"/><path fill="#ffd23f" d="m36 3 9 9-9 9-9-9z"/><path fill="#0f8a4b" d="m36 8 4 4-4 4-4-4zM0 24h24v24H0z"/><path fill="#17110d" d="M0 22h48v3H0zM22 0h3v48h-3zM4 30h16v4H4zM4 38h16v4H4z"/></pattern>' +
    '<pattern id="rings" width="56" height="56" patternUnits="userSpaceOnUse"><path fill="#1c3fa8" d="M0 0h56v56H0z"/><g fill="none" stroke-width="5"><circle cx="28" cy="28" r="22" stroke="#ffd23f"/><circle cx="28" cy="28" r="13" stroke="#fff"/></g><circle cx="28" cy="28" r="6" fill="#f0611a"/><g fill="#5cc8e8"><circle r="7"/><circle cx="56" r="7"/><circle cy="56" r="7"/><circle cx="56" cy="56" r="7"/></g></pattern>' +
    '<pattern id="zigzag" width="40" height="48" patternUnits="userSpaceOnUse"><path fill="#d81e4a" d="M0 0h40v48H0z"/><g fill="none" stroke-width="6"><path stroke="#ffd23f" d="m-10 22 20-16 20 16 20-16"/><path stroke="#17110d" d="m-10 34 20-16 20 16 20-16"/><path stroke="#fff" stroke-width="3" d="m-10 46 20-16 20 16 20-16"/></g><g fill="#0f8a4b"><circle cx="10" cy="44" r="4"/></g></pattern>' +
    '</defs></svg>';

  /* What each stall sells, drawn standing on y = 0, centred on x = 0, about 200 wide and 110 tall. */
  const GOODS = {
    laptop: '<path fill="#17110d" d="M-92-100h136a6 6 0 0 1 6 6V-8H-98v-86a6 6 0 0 1 6-6z"/><path fill="#fff" d="M-90-92H42v78H-90z"/><path fill="#5cc8e8" d="M-90-92H42v32H-90z"/><path fill="#1c3fa8" d="M-90-60v-10l26-14 22 12 30-16 54 22v6z"/><path fill="#17110d" d="M-80-50h54v6h-54zM-80-38h40v4h-40zM-80-30h46v4h-46z"/><path fill="#d81e4a" d="M-2-50h34v24H-2z"/><path fill="#cfc6bd" d="M-110-8H62l6 8h-184z"/><rect x="66" y="-72" width="40" height="72" rx="7" fill="#17110d"/><path fill="#fff" d="M71-63h30v54H71z"/><path fill="#d81e4a" d="M71-63h30v20H71z"/><path fill="#17110d" d="M75-37h22v4H75zM75-29h15v3H75z"/><path fill="#0f8a4b" d="M75-21h22v7H75z"/>',
    chart: [[-84, 1], [-28, 2], [28, 3], [84, 4]].map(function (c) {      // fruit stacked into a rising chart
      let s = '<path fill="#6d3815" d="M' + (c[0] - 24) + '-12h48v12h-48z"/><path fill="#a9622c" d="M' + (c[0] - 24) + '-12h48v4h-48z"/>';
      for (let r = 0; r < c[1]; r++) for (const dx of [-12, 12]) {
        const y = -23 - r * 22, x = c[0] + dx, col = ['#f0611a', '#d81e4a', '#0f8a4b', '#ffd23f'][c[1] - 1];
        s += '<circle cx="' + x + '" cy="' + y + '" r="11.5" fill="' + col + '" stroke="#17110d" stroke-width="1.5"/><circle cx="' + (x - 4) + '" cy="' + (y - 4) + '" r="3" fill="#fff" opacity=".65"/>';
      }
      return s;
    }).join(''),
    code: gear(-62, -74, 30, '#1c3fa8', '') + gear(-14, -56, 20, '#0f8a4b', ' back') +
      '<rect x="-108" y="-26" width="216" height="20" rx="10" fill="#17110d"/><g fill="#cfc6bd"><circle cx="-96" cy="-16" r="5"/><circle cx="-58" cy="-16" r="5"/><circle cx="-20" cy="-16" r="5"/><circle cx="18" cy="-16" r="5"/><circle cx="56" cy="-16" r="5"/><circle cx="94" cy="-16" r="5"/></g><path fill="#17110d" d="M-90-6h10V0h-10zM80-6h10V0H80z"/>' +
      '<g class="parcels">' + [22, 72].map(function (x) { return '<path fill="#fff" stroke="#17110d" stroke-width="2.5" d="M' + (x - 18) + '-56h36v29h-36z"/><path fill="none" stroke="#d81e4a" stroke-width="3" d="m' + (x - 17) + '-55 17 15 17-15"/>'; }).join('') + '</g>',
  };
  GOODS.video = GOODS.megaphone = GOODS.laptop; GOODS.gear = GOODS.code;

  function gear(x, y, r, col, cls) {
    let t = '';
    for (let i = 0; i < 8; i++) t += '<rect x="' + (-r * .17) + '" y="' + (-r * 1.22) + '" width="' + r * .34 + '" height="' + r * .5 + '" transform="rotate(' + i * 45 + ')"/>';
    return '<g transform="translate(' + x + ' ' + y + ')"><g class="gear' + cls + '" fill="' + col + '">' + t + '<circle r="' + r + '"/><circle r="' + r * .42 + '" fill="#fff"/></g></g>';
  }

  /* One stall standing on y = 0, centred on x = 0: 320 wide, 330 tall. */
  function stall(print, icon, label) {
    const other = PRINTS[(PRINTS.indexOf(print) + 1) % 3];
    const n = 8, w = 320 / n;
    let scallops = '', shadow = '';
    for (let i = 0; i < n; i++) {
      const x = -160 + i * w;
      scallops += '<path fill="' + (i % 2 ? '#fff' : 'url(#' + print + ')') + '" stroke="' + INK + '" stroke-width="2.5" d="M' + x + '-250h' + w + 'v14a' + w / 2 + ' ' + w / 2 + ' 0 0 1-' + w + ' 0z"/>';
      shadow += 'M' + x + '-232h' + w + 'v10a' + w / 2 + ' ' + w / 2 + ' 0 0 1-' + w + ' 0z';
    }
    return '<path fill="' + SHADE + '" d="M-150 0h330l24 12h-380z"/>' +
      '<path fill="#fff3d6" d="M-138-250h276v160h-276z"/><path fill="' + SHADE + '" d="' + shadow + '"/>' +
      '<path fill="' + WOOD + '" d="M-146-250h14V0h-14zM132-250h14V0h-14z"/><path fill="' + WOOD2 + '" d="M-136-250h4V0h-4zM142-250h4V0h-4z"/>' +
      '<g transform="translate(0 -92)">' + (GOODS[icon] || GOODS.laptop) + '</g>' +
      '<path fill="' + WOOD + '" d="M-160-94h320v16h-320z"/><path fill="#a9622c" d="M-160-94h320v5h-320z"/>' +
      '<path fill="url(#' + other + ')" d="M-150-78h300V0h-300z"/><path fill="' + SHADE + '" d="M-150-78h300v9h-300z"/>' +
      '<path fill="url(#' + print + ')" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" d="M-136-316h272l24 66h-320z"/><path fill="#fff" opacity=".16" d="M-136-316h110l-14 66h-120z"/>' + scallops +
      (label ? '<path fill="' + INK + '" d="M-118-60h236v42h-236z"/><path fill="none" stroke="#ffb81c" stroke-width="2" d="M-113-55h226v32h-226z"/><text y="-31.5" text-anchor="middle" fill="#fff" font-size="21" font-weight="800">' + label + '</text>' : '');
  }

  function bunting(x1, x2, y) {
    let s = '<path fill="none" stroke="' + INK + '" stroke-width="2.5" d="M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y + 76) + ' ' + x2 + ' ' + y + '"/>';
    const n = Math.round((x2 - x1) / 44);
    for (let i = 1; i < n; i++) {
      const t = i / n, x = x1 + (x2 - x1) * t, yy = y + 76 * 2 * t * (1 - t);
      s += '<path fill="' + ['#d81e4a', '#fff', '#1c3fa8', '#0f8a4b'][i % 4] + '" d="M' + (x - 13) + ' ' + yy + 'h26l-13 27z"/>';
    }
    return s;
  }

  // list: up to three {id, icon, label}; every label is already escaped.
  function scene(list) {
    const xs = list.length === 1 ? [800] : list.length === 2 ? [590, 1010] : [400, 800, 1200];
    const roofs = 'M0 330h90v-60h110v40h80v-90l60-40 60 40v70h120v-50h90v-40h70v80h100v-120h40v-30h40v30h40v90h110v-60l70-46 70 46v90h90v-70h100v50h80v-90h110v100h110v230H0z';
    return '<svg class="scene" viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Market stalls with print-fabric awnings, one for each service">' +
      '<circle cx="1180" cy="190" r="170" fill="#ffd873"/>' +
      '<path fill="#ff9d1e" d="' + roofs + '"/><path fill="#f58513" d="M0 420V360h140v-40h90v50h160v-30h130v40h190v-60h100v50h180v-30h120v40h170v-60h110v50h210v50z"/>' +
      bunting(-20, 600, 96) + bunting(600, 1000, 96) + bunting(1000, 1620, 96) +
      '<path fill="#a63d12" d="M0 410h1600v110H0z"/><path fill="#8c300c" d="M0 478h1600v42H0z"/>' +
      list.map((s, i) => '<a href="services.html#' + s.id + '" aria-label="' + s.label + '"><g transform="translate(' + xs[i] + ' 470)">' + stall(PRINTS[i % 3], s.icon, s.label) + '</g></a>').join('') + '</svg>';
  }

  const single = (i, icon) => '<svg class="one" viewBox="-190 -330 400 352" aria-hidden="true">' + stall(PRINTS[i % 3], icon, '') + '</svg>';
  const swatch = i => '<svg class="swatch" aria-hidden="true"><rect width="100%" height="100%" fill="url(#' + PRINTS[i % 3] + ')"/></svg>';

  window.ART = { defs, scene, single, swatch };
})();
