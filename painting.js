import { escapeXML } from './utils.js';
import { SKY, WORLD_BOUNDS } from './sky-world.js';

export const DEFAULT_PALETTE = [
  { id: 'yellow-dark', name: 'Dunkelgelb', color: '#d5a600' },
  { id: 'yellow', name: 'Gelb', color: '#fff20b' },
  { id: 'yellow-light', name: 'Hellgelb', color: '#fff6a3' },
  { id: 'red-dark', name: 'Dunkelrot', color: '#b82332' },
  { id: 'red', name: 'Rot', color: '#ff3935' },
  { id: 'red-light', name: 'Hellrot', color: '#ffaaa0' },
  { id: 'green-dark', name: 'Dunkelgrün', color: '#178346' },
  { id: 'green', name: 'Grün', color: '#4acb59' },
  { id: 'green-light', name: 'Hellgrün', color: '#b5ed9b' },
  { id: 'blue-dark', name: 'Dunkelblau', color: '#1238a8' },
  { id: 'blue', name: 'Blau', color: '#1d55ff' },
  { id: 'blue-light', name: 'Hellblau', color: SKY.color },
  { id: 'pink-dark', name: 'Dunkelrosa', color: '#ce3890' },
  { id: 'pink', name: 'Rosa', color: '#ff87ce' },
  { id: 'pink-light', name: 'Hellrosa', color: '#ffd0e8' },
  { id: 'black', name: 'Schwarz', color: '#000000' },
  { id: 'gray', name: 'Grau', color: '#969ba5' },
  { id: 'white', name: 'Weiß', color: '#ffffff' },
];
export const BUCKET_COLOR_IDS = ['yellow', 'red', 'green', 'blue', 'pink', 'white'];
export const WORLD_COLOR_IDS = {
  sky: 'white', water: 'white', grass: 'white', path: 'white', sun: 'white',
  'cloud-0': 'white', 'cloud-1': 'white', 'cloud-2': 'white', 'cloud-3': 'white',
  'radio-wall': 'white', 'radio-roof': 'white', 'radio-lower': 'white',
  'concert-wall': 'white', 'concert-roof': 'white',
  'concert-door': 'white', 'concert-poster-left': 'white', 'concert-poster-right': 'white',
  'home-wall': 'white', 'home-roof': 'white', 'home-door': 'white', 'home-trim': 'white',
  'office-wall': 'white', 'office-roof': 'white', 'office-door': 'white',
  'office-window-left': 'white', 'office-window-right': 'white', 'help-sign': 'white',
  'stage-wall': 'white', 'stage-roof': 'white',
};
export const PALETTE_LIMIT = 30;
export const PAINT_PAGE_SIZE = 6;
export const PAINT_RESET = { x: 350, y: 900 };
export const PAINT_NEXT = { x: 1220, y: 980 };
export function paletteColors(saved) {
  const colors = (Array.isArray(saved) ? saved : []).slice(0, PALETTE_LIMIT).map((item, i) => ({
    id: /^[a-z0-9][a-z0-9-]{0,63}$/.test(item?.id) ? item.id : `color-${i}`,
    name: typeof item?.name === 'string' ? item.name : '', color: /^#[a-f0-9]{6}$/i.test(item?.color) ? item.color : '#fff20b',
  }));
  // Older documents have six colors. Keep their edits and add the missing shades.
  return [...DEFAULT_PALETTE.map(base => ({ ...(colors.find(color => color.id === base.id) || base) })),
    ...colors.filter(color => !DEFAULT_PALETTE.some(base => base.id === color.id))].slice(0, PALETTE_LIMIT);
}
export const bucketColors = (palette = DEFAULT_PALETTE) => BUCKET_COLOR_IDS.map(id => palette.find(color => color.id === id) || DEFAULT_PALETTE.find(color => color.id === id));
export const paintSlots = (palette, page = 0) => bucketColors(palette).slice(page * PAINT_PAGE_SIZE, (page + 1) * PAINT_PAGE_SIZE).map((color, i) => ({ ...color, x: 1020 + i % 3 * 145, y: 790 + Math.floor(i / 3) * 110 }));
export const paintPages = palette => Math.max(1, Math.ceil(bucketColors(palette).length / PAINT_PAGE_SIZE));
export const FLOWERS = [
  [257, 554, '#ffffff', 38], [1630, 488, '#ffffff', 30], [1001, 895, '#ffffff', 44], [385, 74, '#ffffff', 36],
  [1221, 906, '#ffffff', 40], [1606, 683, '#ffffff', 28], [-46, 794, '#ffffff', 40], [798, 979, '#ffffff', 36],
  [-210, 146, '#ffffff', 28], [1697, 953, '#ffffff', 36], [1759, 363, '#ffffff', 38], [-184, 621, '#ffffff', 32],
  [403, 253, '#ffffff', 36], [716, 638, '#ffffff', 36], [-160, 472, '#ffffff', 36], [876, 877, '#ffffff', 30],
  [1540, 690, '#ffffff', 28], [556, 409, '#ffffff', 36], [21, 691, '#ffffff', 40], [104, 511, '#ffffff', 44],
  [-211, 358, '#ffffff', 40], [-29, 925, '#ffffff', 38], [1110, 575, '#ffffff', 30],
].map(([x, y, color, size]) => {
  const larger = Math.round(size * 1.25), extra = larger - size;
  return [x - extra / 2, y - extra * 1.2, color, larger];
});
export const TREES = [[-35, 40, 115, 165, '#ffffff'], [1700, 420, 135, 195, '#ffffff'], [1268, 150, 125, 180, '#ffffff'], [-215, 690, 140, 200, '#ffffff'], [565, 800, 110, 155, '#ffffff']];
export const CLOUDS = [[356, -310, 140, 60], [1155, -285, 145, 60], [760, -330, 120, 52], [1560, -300, 110, 48]];
export const WORLD_PATH = 'M600 640C600 530 760 448 930 450C1110 452 1262 535 1260 643C1258 748 1105 832 930 830C752 828 600 752 600 640M930 450C928 400 945 360 955 335M697 506C640 400 560 260 520 120M600 640C540 580 480 505 420 500M-110 335C0 380 150 425 236 448M230 372C232 450 330 500 420 500M420 500C395 650 440 850 470 1060M1163 506C1300 440 1460 440 1558 405M1225 728C1320 780 1360 840 1420 858';
const rect = (x, y, w, h) => ({ x, y, w, h });
export const PAINT_SURFACES = [
  { id: 'radio-wall', key: 'paint_music_wall', bounds: rect(106, 177, 247, 105), walk: { x: 159, y: 337 } },
  { id: 'radio-roof', key: 'paint_music_roof', bounds: rect(106, 154, 247, 23), walk: { x: 229, y: 112 } },
  { id: 'concert-wall', key: 'paint_concert_wall', bounds: rect(1429, 178, 263, 138), walk: { x: 1478, y: 368 } },
  { id: 'concert-roof', key: 'paint_concert_roof', bounds: rect(1422, 142, 277, 25), walk: { x: 1558, y: 113 } },
  { id: 'home-wall', key: 'paint_home_wall', bounds: rect(852, 582, 156, 108), walk: { x: 930, y: 767 } },
  { id: 'home-roof', key: 'paint_home_roof', bounds: rect(842, 550, 176, 32), walk: { x: 930, y: 522 } },
  { id: 'office-wall', key: 'paint_office_wall', bounds: rect(96, 788, 208, 112), walk: { x: 200, y: 938 } },
  { id: 'office-roof', key: 'paint_office_roof', bounds: rect(83, 748, 234, 40), walk: { x: 200, y: 713 } },
  { id: 'stage-wall', key: 'paint_stage_wall', bounds: rect(672, 106, 555, 155), walk: { x: 782, y: 338 } },
  { id: 'stage-roof', key: 'paint_stage_roof', bounds: rect(672, 52, 555, 57), walk: { x: 645, y: 110 } },
  // Small details are painted with a carried bucket; the mailbox belongs to the picture.
  { id: 'radio-lower', key: 'paint_music_lower', bucket: true, bounds: rect(93, 231, 272, 70), walk: { x: 159, y: 347 } },
  { id: 'home-door', key: 'paint_home_door', bucket: true, bounds: rect(911, 640, 38, 50), walk: { x: 930, y: 757 } },
  { id: 'home-trim', key: 'paint_home_trim', bucket: true, bounds: rect(859, 623, 142, 36), walk: { x: 830, y: 651 } },
  { id: 'office-door', key: 'paint_office_door', bucket: true, bounds: rect(180, 847, 40, 53), walk: { x: 200, y: 938 } },
  { id: 'office-window-left', key: 'paint_office_window_left', bucket: true, bounds: rect(113, 845, 39, 32), walk: { x: 70, y: 871 } },
  { id: 'office-window-right', key: 'paint_office_window_right', bucket: true, bounds: rect(248, 845, 39, 32), walk: { x: 330, y: 871 } },
  { id: 'concert-door', key: 'paint_concert_door', bucket: true, bounds: rect(1536, 247, 48, 65), walk: { x: 1558, y: 393 } },
  { id: 'concert-poster-left', key: 'paint_concert_poster_left', bucket: true, bounds: rect(1464, 237, 58, 51), walk: { x: 1475, y: 350 } },
  { id: 'concert-poster-right', key: 'paint_concert_poster_right', bucket: true, bounds: rect(1602, 239, 56, 44), walk: { x: 1643, y: 348 } },
  { id: 'help-sign', key: 'paint_help_sign', bucket: true, reach: 42, bounds: rect(1050, 651, 90, 56), walk: { x: 1045, y: 685 } },
  { id: 'mailbox', key: 'paint_mailbox', bounds: rect(1368, 687, 120, 140), walk: { x: 1509, y: 819 } },
  { id: 'sun', key: 'paint_sun', bounds: rect(190, -300, 102, 106), walk: { x: 241, y: -159 }, reach: 55, sky: true },
  ...CLOUDS.map(([x, y, w, h], i) => ({ id: `cloud-${i}`, key: 'paint_cloud', bounds: rect(x, y, w, h), walk: { x: x + w / 2, y: y + h + 38 }, reach: 60, sky: true })),
  ...TREES.map(([x, y, w, h], i) => ({ id: `tree-${i}`, key: 'paint_tree', bounds: rect(x, y, w, h * .71), walk: [{ x: -62, y: 120 }, { x: 1680, y: 520 }, { x: 1330, y: 322 }, { x: -145, y: 882 }, { x: 680, y: 900 }][i], reach: 65 })),
  ...FLOWERS.map(([x, y, , size], i) => ({ id: `flower-${i}`, key: 'paint_flower', bounds: rect(x, y, size, size * .7), walk: { x: x + size / 2, y: y + size + 20 }, reach: 42 })),
  { id: 'water', key: 'paint_water', bounds: rect(WORLD_BOUNDS.left, 1025, WORLD_BOUNDS.width, 75), walk: { x: 800, y: 1005 }, reach: 55 },
  { id: 'path', key: 'paint_path', walk: { x: 600, y: 640 }, ground: true },
  { id: 'grass', key: 'paint_grass', walk: { x: 760, y: 600 }, ground: true },
  { id: 'sky', key: 'paint_sky', walk: { x: 800, y: SKY.top + 230 }, ground: true, sky: true },
];
export const BUCKET_SURFACES = PAINT_SURFACES.filter(surface => surface.bucket || /^(tree|flower)-/.test(surface.id));
export function cleanPaint(saved, palette = DEFAULT_PALETTE) {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
  const allowed = new Set(bucketColors(palette).map(color => color.color.toLowerCase()));
  return Object.fromEntries(PAINT_SURFACES.filter(surface => /^#[a-f0-9]{6}$/i.test(saved[surface.id]) && (!BUCKET_SURFACES.includes(surface) || allowed.has(saved[surface.id].toLowerCase()))).map(surface => [surface.id, saved[surface.id]]));
}
export const surfaceDistance = (position, surface) => surface.ground ? 0 : Math.hypot(position.x - Math.max(surface.bounds.x, Math.min(surface.bounds.x + surface.bounds.w, position.x)), position.y - Math.max(surface.bounds.y, Math.min(surface.bounds.y + surface.bounds.h, position.y)));
export const canPaintSurface = (position, surface) => !!surface && !!surface.sky === (position.y < 0) && surfaceDistance(position, surface) <= (surface.reach ?? 85);
const pathSegments = [];
const line = (a, b) => pathSegments.push([a, b]);
const curve = (a, c, b) => { let previous = a; for (let i = 1; i <= 30; i++) { const t = i / 30, u = 1 - t, next = { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y }; line(previous, next); previous = next; } };
const cubic = (a, c1, c2, b) => { let previous = a; for (let i = 1; i <= 30; i++) { const t = i / 30, u = 1 - t, next = { x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x, y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y }; line(previous, next); previous = next; } };
// The walkable road follows WORLD_PATH (absolute M, L, Q and C commands only).
let cursor = null;
for (const [, command, numbers] of WORLD_PATH.matchAll(/([MLQC])([^MLQC]*)/g)) {
  const v = numbers.trim().split(/[\s,]+|(?=-)/).filter(Boolean).map(Number), point = i => ({ x: v[i], y: v[i + 1] });
  if (command === 'L') line(cursor, point(0));
  if (command === 'Q') curve(cursor, point(0), point(2));
  if (command === 'C') cubic(cursor, point(0), point(2), point(4));
  cursor = point(v.length - 2);
}
export function onPath(position) {
  return pathSegments.some(([a, b]) => {
    const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((position.x - a.x) * dx + (position.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(position.x - a.x - t * dx, position.y - a.y - t * dy) < 53;
  });
}
export function nearbyPaintSurface(position) {
  return BUCKET_SURFACES.filter(surface => canPaintSurface(position, surface)).sort((a, b) => surfaceDistance(position, a) - surfaceDistance(position, b))[0] || null;
}
export function paintColor(id, original, paint = {}, palette = DEFAULT_PALETTE) {
  const buckets = bucketColors(palette), plant = /^(tree|flower)-/.test(id), bucket = BUCKET_SURFACES.some(surface => surface.id === id);
  const originalId = WORLD_COLOR_IDS[id] || (plant ? DEFAULT_PALETTE.find(color => BUCKET_COLOR_IDS.includes(color.id) && color.color === original)?.id : null);
  const fallback = palette.find(color => color.id === originalId)?.color || DEFAULT_PALETTE.find(color => color.id === originalId)?.color || (plant ? buckets[0].color : original);
  return /^#[a-f0-9]{6}$/i.test(paint[id]) && (!bucket || buckets.some(color => color.color.toLowerCase() === paint[id].toLowerCase())) ? paint[id] : fallback;
}
export function paintAttributes(id, original, paint = {}, interactive = false, property = 'fill', label = '', palette = DEFAULT_PALETTE) {
  const color = paintColor(id, original, paint, palette);
  return `data-paint-target="${id}" data-paint-property="${property}" ${property === 'color' ? `style="color:${color}"` : `${property}="${color}"`}${interactive ? ` tabindex="0" role="button" aria-label="${escapeXML(label)}" class="paint-surface"` : ''}`;
}
export function readableInk(color) {
  const rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722 > .3 ? '#101014' : '#ffffff';
}
export function createPaintPreview(root, id, color, palette = DEFAULT_PALETTE) {
  const undo = [];
  if (!PAINT_SURFACES.some(surface => surface.id === id) || !/^#[a-f0-9]{6}$/i.test(color) || BUCKET_SURFACES.some(surface => surface.id === id) && !bucketColors(palette).some(bucket => bucket.color.toLowerCase() === color.toLowerCase())) return () => {};
  const change = (node, property, value) => {
    if (property === 'color') {
      const previous = node.style.color; node.style.color = value; undo.push(() => { node.style.color = previous; });
    } else {
      const previous = node.getAttribute(property); node.setAttribute(property, value);
      undo.push(() => { if (previous === null) node.removeAttribute(property); else node.setAttribute(property, previous); });
    }
  };
  for (const node of root.querySelectorAll(`[data-paint-target="${id}"]`)) {
    const property = node.dataset.paintProperty;
    if (['fill', 'stroke', 'color', 'stop-color'].includes(property)) change(node, property, color);
  }
  for (const node of root.querySelectorAll(`[data-paint-ink="${id}"]`)) change(node, 'fill', readableInk(color));
  return () => { while (undo.length) undo.pop()(); };
}
export function paintCanMarkup(color) {
  return `<g stroke="#101014" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M18 30V20q22-30 44 0v10" fill="none"/><path d="m10 25 7 58q23 10 46 0l7-58Z" fill="${color}"/><ellipse cx="40" cy="25" rx="30" ry="9" fill="#fffcee"/><ellipse cx="40" cy="25" rx="23" ry="5" fill="${color}" stroke-width="2"/><path d="M23 44v21" stroke="#ffffff" stroke-width="5" opacity=".7"/><path d="M48 40q-13 15 0 20 13-5 0-20Z" fill="#fffcee" stroke-width="2"/></g>`;
}
