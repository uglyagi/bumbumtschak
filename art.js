import { brandSymbols, socialPadsMarkup } from './social.js';
import { bandSymbols, animalSymbols } from './cover-art.js';
import { ANIMALS, BAND, PALETTE, text } from './content.js';
import { escapeXML as escape } from './utils.js';
import { WORLD, WORLD_SPAWN } from './game-core.js';
import { FLOWERS, TREES, CLOUDS, WORLD_PATH, PAINT_SURFACES, BUCKET_SURFACES, paintAttributes, paintColor, readableInk } from './painting.js';
import { SKY, GROUND_ROCKET } from './sky-world.js';
import { spaceMarkup } from './space-art.js';
import { rocketWreckageMarkup, rocketRepairOpacity } from './rocket-wreckage.js';
import { animalHref } from './hat-quest.js';
import { STAGE_ART, RADIO_ART, CONCERTS_ART, SOCIAL_ART, GROWNUPS_ART, WARDROBE_ART, HELP_ART, WATER_LINES, WATER_EDGE, GROUND_EDGE, DRAWN_PATH, OUTHOUSE_ART, SUN_ART, SCENERY_SYMBOLS } from './world-art.js';
export const icon = (name, cls = '') => {
  const paths = {
    music: '<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
    arrow: '<path d="M5 12h14M13 5l7 7-7 7"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    play: '<path d="m8 4 13 8-13 8Z" fill="currentColor"/>',
    pause: '<path d="M7 4v16M17 4v16" stroke-width="5"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15"/>',
    sound: '<path d="m11 4-6 5H2v6h3l6 5ZM15 8q6 4 0 8M18 4q10 8 0 16"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9 8a3 3 0 0 1 6 1c0 2-3 2-3 5M12 17h.01"/>',
    external: '<path d="M14 3h7v7M21 3 10 14M10 5H4v15h15v-6"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18M7 15h3M14 15h3"/>',
    cassette: '<rect x="2" y="4" width="20" height="16" rx="3"/><rect x="5" y="7" width="14" height="6" rx="3"/><circle cx="8" cy="10" r="1"/><circle cx="16" cy="10" r="1"/><path d="m6 20 2-4h8l2 4"/>',
  };
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.music}</svg>`;
};
export const avatar = (id, cls = '', hat = false) => `<svg class="animal-art ${cls}" viewBox="0 0 100 120" aria-hidden="true"><use href="${animalHref(id, hat)}"/></svg>`;
export const memberArt = id => `<svg class="member-art" viewBox="0 0 170 190" aria-hidden="true"><use href="#band-${id}"/></svg>`;

export const defs = () => `<defs>${brandSymbols}
  <pattern id="speaker" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#111"/></pattern>
  ${animalSymbols()}
  ${bandSymbols()}
  ${SCENERY_SYMBOLS}
</defs>`;

const stationMarkup = (id, label, content, active = true) => `<g class="world-station" ${active ? `data-station="${id}" role="button" tabindex="0" aria-label="${escape(label)}"` : ''}>${content}</g>`;
export function rocketMarkup(rocket, animal) {
  const position = rocket.position || GROUND_ROCKET;
  const interactionLabel = text(rocket.damaged ? 'rocket_needs_tools' : 'rocket_board');
  if (rocket.broken) {
    const assembled = rocket.repair == null ? '' : rocketMarkup({ ...rocket, position: { x: 0, y: 0 }, broken: false, damaged: false, riding: false, angle: 0 }, animal).replace('id="rocket"', 'id="rocket-repaired" pointer-events="none" opacity="' + rocketRepairOpacity(rocket.repair).toFixed(3) + '"');
    return `<g id="rocket" class="world-station" data-station="rocket" role="button" tabindex="0" aria-label="${escape(interactionLabel)}" transform="translate(${position.x} ${position.y})">${assembled}${rocketWreckageMarkup(rocket.impact ?? 1, rocket.repair)}</g>`;
  }
  return `<g id="rocket" transform="translate(${position.x} ${position.y})" ${rocket.riding ? '' : `class="world-station" data-station="rocket" role="button" tabindex="0" aria-label="${escape(interactionLabel)}"`}>
    <g id="rocket-vibration"><g id="rocket-hull" transform="rotate(${rocket.angle || 0} 0 -86)" stroke="#101014" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <ellipse id="rocket-shadow" cy="3" rx="36" ry="9" fill="#101014" stroke="none" opacity=".15" ${rocket.airborne ? 'hidden=""' : ''}/>
      <path class="rocket-flame" d="M-12-30Q-16-8 0 0 17-10 12-30Z" fill="#fff20b" ${rocket.airborne && !rocket.damaged ? '' : 'hidden=""'}/>
      <path d="M-17-63q-23 8-25 40l26-15M17-63q23 8 25 40l-26-15" fill="#ffffff"/>
      <path d="M-19-111Q-29-78-17-33h34q12-45 2-78Z" fill="${rocket.damaged ? '#d3d2c7' : '#ffffff'}"/>
      <path d="M-19-111Q-12-135 0-143q13 9 19 32Z" fill="#ffffff"/>
      <path d="M-17-34h34v9h-34Z" fill="#ffffff"/>
      <path d="m-21-25-9 23h12m39-23 9 23H18" fill="none"/>
      <circle cy="-86" r="20" fill="#ffffff"/>
      ${rocket.riding ? `<clipPath id="rocket-window-clip"><circle cy="-86" r="17"/></clipPath><g clip-path="url(#rocket-window-clip)"><g id="rocket-pilot-upright" transform="rotate(${-1 * (rocket.angle || 0)} 0 -86)"><use id="rocket-pilot" href="${animalHref(animal, rocket.hat)}" x="-23" y="-111" width="46" height="55"${rocket.pilotHidden ? ' hidden=""' : ''}/></g></g>` : '<path d="m-9-94-3 7" stroke="#ffffff" stroke-width="5"/>'}
      <circle cy="-86" r="20" fill="none"/>
      <path d="M-8-54H8" stroke-width="3"/>
      ${rocket.damaged ? '<path d="m-12-71 10 11-7 8 13 12M-13-122l13-5 9 10" fill="none" stroke-width="3"/><path d="M-13-48h24v10h-24Z" fill="#ffb76c" stroke-width="2"/><path d="M-7-43h12" stroke-width="2"/>' : ''}
    </g>
    ${rocket.damaged ? '<g class="rocket-smoke" fill="#aaa6b3" stroke="#101014" stroke-width="2"><circle cx="28" cy="-27" r="9"/><circle cx="35" cy="-44" r="11"/><circle cx="30" cy="-65" r="7"/></g>' : ''}
    <g id="rocket-paint" transform="translate(22 -82) scale(.28)" hidden=""></g>
    <g id="rocket-toolbox" transform="translate(-44 -82) scale(.28)" hidden=""></g></g>
  </g>`;
}
export const mapLabel = (x, y, text, width = 180, color = '#fffcee') => `<g class="map-label" transform="translate(${x} ${y})"><rect x="${-width / 2}" y="-23" width="${width}" height="38" rx="9" fill="${color}" stroke="#101014" stroke-width="3"/><text y="3" text-anchor="middle" font-size="${Math.min(17, (width - 18) / (text.length * .6 || 1))}" font-weight="900" fill="#101014">${escape(text)}</text></g>`;
export function bandLabel(member, x, y, width, detail) {
  const short = (text, max) => text.length > max ? `${text.slice(0, max - 1)}…` : text;
  return `<g class="map-label" transform="translate(${x} ${y})"><title>${escape(`${member.name}${detail ? ` · ${detail}` : ''}`)}</title><rect x="${-width / 2}" y="-25" width="${width}" height="44" rx="9" fill="#fffcee" stroke="#101014" stroke-width="3"/><text y="-7" text-anchor="middle" font-size="${Math.min(15, (width - 18) / (Math.min(member.name.length, 25) * .66 || 1))}" font-weight="900">${escape(short(member.name, 25))}</text><text y="10" text-anchor="middle" font-size="${Math.min(11, (width - 18) / (Math.min(detail.length, 36) * .64 || 1))}" font-weight="700">${escape(short(detail, 36))}</text></g>`;
}

export function worldMarkup(paint = {}, painting = false, scene = 'world', rocket = {}, animal = ANIMALS[0].id, snapshot = false) {
  const paintControls = new Set();
  const P = (id, original, property = 'fill') => {
    const surface = PAINT_SURFACES.find(surface => surface.id === id);
    const interactive = painting && BUCKET_SURFACES.includes(surface) && !rocket.riding && !!surface?.sky === (scene === 'sky') && !paintControls.has(id);
    if (interactive) paintControls.add(id);
    return paintAttributes(id, original, paint, interactive, property, text(surface?.key || ''), PALETTE);
  };
  const activeGround = scene === 'world' && !rocket.riding && !snapshot;
  const c = { P, escape, text, fs: (key, max, width) => Math.min(max, width / (text(key).length * .6 || 1)), ink: id => readableInk(paintColor(id, '#ffffff', paint, PALETTE)) };
  const station = (id, label, content) => stationMarkup(id, label, content, activeGround);
  const flowers = FLOWERS;
  const grass = [[1, 581], [859, 750], [1335, 110], [133, 641], [1664, 84], [1758, 808], [1525, 556], [497, 673], [732, 868], [1099, 987], [72, 976], [1631, 357], [375, 939], [-149, 950]];
  return `<svg id="world-svg" xmlns="http://www.w3.org/2000/svg" viewBox="60 120 1480 850" font-family="Trebuchet MS, Arial, sans-serif" aria-hidden="false" aria-label="${escape(text('world_title'))}" preserveAspectRatio="xMidYMid meet">
    ${defs()}
    <rect x="${WORLD.left}" y="${SKY.top}" width="${WORLD.width}" height="${WORLD.height - SKY.top}" ${P('sky', '#ffffff')}/>
    ${snapshot ? '' : spaceMarkup(paint, false)}
    <path d="${GROUND_EDGE}V${WORLD.height}H${WORLD.left}Z" ${P('grass', '#ffffff')}/>
    <path d="${GROUND_EDGE}" fill="none" stroke="#101014" stroke-width="4"/>
    <g fill="none" stroke="#101014" stroke-linecap="round" stroke-linejoin="round">
      <path d="${DRAWN_PATH}" stroke-width="115"/>
      <path d="${DRAWN_PATH}" ${P('path', '#ffffff', 'stroke')} stroke-width="106"/>
    </g>
    <g fill="none" stroke="#101014" stroke-width="3" stroke-linecap="round" opacity=".7">${grass.map(([x, y]) => `<path d="m${x} ${y} -7-14 13 9 3-18 6 15 8-7"/>`).join('')}</g>
    <g transform="translate(195 -295)">${SUN_ART(c)}</g>
    ${CLOUDS.map(([x, y, w, h], i) => `<use href="#cloud-${i % 4}" x="${x}" y="${y}" width="${w}" height="${h}" overflow="visible" ${P(`cloud-${i}`, '#ffffff', 'color')}/>`).join('')}
    ${snapshot ? '' : '<g id="friends-hidden"></g>'}
    ${TREES.map(([x, y, w, h, color], i) => `<use href="#tree" x="${x}" y="${y}" width="${w}" height="${h}" overflow="visible" ${P(`tree-${i}`, color, 'color')}/>`).join('')}
    ${STAGE_ART(c)}
    ${BAND.map((member, i) => {
      const [x, y, width, height, labelX, labelWidth] = [[718, 127, 133, 150, 782, 155], [887, 126, 145, 161, 957, 185], [1069, 120, 147, 164, 1144, 188]][i];
      return station(member.id, text('action_member', { name: member.name }), `<use href="#band-${member.id}" x="${x}" y="${y}" width="${width}" height="${height}"/>${bandLabel(member, labelX, 321, labelWidth, member.sound)}`);
    }).join('')}
    ${station('radio', text('sign_radio'), `${RADIO_ART(c)}<use href="#note" class="floating-note" x="372" y="152" width="33" height="44"/>`)}
    <g id="outhouse" transform="translate(-110 300) scale(.75)">${OUTHOUSE_ART}</g>
    ${station('concerts', text('sign_concerts'), CONCERTS_ART(c))}
    ${station('social', text('sign_social'), SOCIAL_ART(c))}
    ${station('grownups', text('sign_grownups'), GROWNUPS_ART(c))}
    ${station('wardrobe', text('sign_wardrobe'), WARDROBE_ART(c))}
    ${station('help', text('help_open'), HELP_ART(c))}
    ${flowers.map(([x, y, color, size], i) => `<use href="#flower" x="${x}" y="${y}" width="${size}" height="${size * 1.2}" ${P(`flower-${i}`, color, 'color')}/>`).join('')}
    <g stroke="#101014" stroke-width="4"><path d="${WATER_EDGE}V${snapshot ? WORLD.height : WORLD.height + 10000}H${WORLD.left}Z" ${P('water', '#ffffff')}/></g>${WATER_LINES}
    ${snapshot ? '' : rocketMarkup(rocket, animal)}
    ${snapshot ? '' : `
    <g id="friends-world"></g>
    <g id="friends-fire"></g>
    <g id="destination-marker" hidden=""><ellipse rx="17" ry="8" fill="none" stroke="#101014" stroke-width="3" stroke-dasharray="4 4"/></g>
    <g id="player" transform="translate(${WORLD_SPAWN.x} ${WORLD_SPAWN.y})"><ellipse cx="0" cy="0" rx="25" ry="9" fill="#101014" opacity=".18"/><g id="player-body"><use id="player-use" href="#animal-cat" x="-34" y="-77" width="68" height="82"/><g id="carried-tape" transform="translate(-29 -39) scale(.44)" hidden=""></g><g id="carried-toolbox" transform="translate(-43 -63) scale(.4)" hidden=""></g><g id="carried-paint" transform="translate(12 -44) scale(.38)" hidden=""></g></g></g>`}
  </svg>`;
}

export function landscapeMarkup(paint, prefix, x, y, width) {
  const scale = width / WORLD.width;
  const source = worldMarkup(paint, false, 'world', {}, ANIMALS[0].id, true);
  const body = source.slice(source.indexOf('>') + 1, source.lastIndexOf('</svg>'))
    .replace(/\bid="([^"]+)"/g, (_, id) => `id="${prefix}-${id}"`)
    .replace(/href="#([^"]+)"/g, (_, id) => `href="#${prefix}-${id}"`)
    .replace(/url\(#([^\)]+)\)/g, (_, id) => `url(#${prefix}-${id})`);
  return `<g transform="translate(${x - WORLD.left * scale} ${y + 380 * scale}) scale(${scale})"><defs><clipPath id="${prefix}-crop"><rect x="${WORLD.left}" y="-380" width="${WORLD.width}" height="1480"/></clipPath></defs><g clip-path="url(#${prefix}-crop)">${body}</g></g>`;
}
