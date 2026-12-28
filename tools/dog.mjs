// Scout, the OffLeash mascot, as SVG. Poses: idle, ruff, good, nailed, peek.
const FUR = '#E9A95B', CREAM = '#FFF1DC';
const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="13" fill="#2B1710"/><circle cx="${x + 4}" cy="${y - 5}" r="4" fill="#fff"/>`;
const happy = (x, y) => `<path d="M${x - 13} ${y + 5} Q${x} ${y - 13} ${x + 13} ${y + 5}" class="ln"/>`;
const sleepy = (x, y) => `<path d="M${x - 12} ${y} h24 q0 14 -12 14 t-12 -14z" fill="#2B1710"/><path d="M${x - 15} ${y} q15 4 30 0" class="ln"/>`;
const limb = (d, w = 38) => `<path d="${d}" stroke="#D08F45" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="url(#limb)" stroke-width="${w - 5}" stroke-linecap="round" fill="none"/>`;
const paw = (x, y, r = 20) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cream)"/><path d="M${x - 6} ${y + 5} v9 M${x + 6} ${y + 5} v9" stroke="#D9B98E" stroke-width="3" stroke-linecap="round"/>`;

export function head(mood = 'idle') {
  const eyes = { idle: eye(172, 128) + eye(244, 128), good: eye(172, 128) + eye(244, 128), ruff: sleepy(172, 130) + sleepy(244, 130), nailed: happy(172, 128) + happy(244, 128), peek: eye(172, 128) + eye(244, 128) }[mood];
  const mouth = {
    ruff: '<path d="M192 187 q16 -9 32 0" class="ln"/>',
    nailed: '<path d="M182 173 Q208 186 234 173 Q232 214 208 214 Q184 214 182 173z" fill="#7A2A22"/><path d="M194 200 q14 -12 28 0 q-3 14 -14 14 t-14 -14z" fill="#FF8A8A"/>',
  }[mood] ?? '<path d="M198 181 q10 1 10 -9 q0 10 10 9 v16 q-1 12 -10 12 t-10 -12z" fill="#FF8A8A"/><path d="M180 174 Q194 190 208 175 Q222 190 236 174" class="ln"/>';
  const brow = mood === 'good' ? '<path d="M158 102 l24 7 M258 102 l-24 7" class="ln"/>' : mood === 'ruff' ? '<path d="M158 108 l22 -8 M258 108 l-22 -8" class="ln"/>' : '';
  const up = mood === 'nailed';
  return `<g>
  <ellipse cx="208" cy="130" rx="102" ry="88" fill="url(#fur)"/>
  <path d="M208 42 C188 66 190 104 197 142 h22 C226 104 228 66 208 42z" fill="${CREAM}" opacity=".9"/>
  <path d="${up ? 'M134 66 C92 46 42 60 34 100 C34 126 66 134 92 124 C116 114 134 92 134 66z' : 'M134 62 C92 58 72 96 70 142 C70 178 82 198 98 196 C120 190 128 132 142 94z'}" fill="url(#ear)"/>
  <path d="${up ? 'M282 66 C324 46 374 60 382 100 C382 126 350 134 324 124 C300 114 282 92 282 66z' : 'M282 62 C324 58 344 96 346 142 C346 178 334 198 318 196 C296 190 288 132 274 94z'}" fill="url(#ear)"/>
  <ellipse cx="208" cy="168" rx="52" ry="40" fill="url(#cream)"/>
  <ellipse cx="146" cy="160" rx="14" ry="9" fill="#FF8F7A" opacity=".55"/><ellipse cx="270" cy="160" rx="14" ry="9" fill="#FF8F7A" opacity=".55"/>
  ${eyes}${brow}${mouth}
  <ellipse cx="208" cy="151" rx="18" ry="13" fill="#2B1710"/><ellipse cx="203" cy="146" rx="6" ry="3" fill="#fff" opacity=".5"/></g>`;
}
export const defs = `<defs>
  <radialGradient id="fur" cx=".4" cy=".25" r=".85"><stop offset="0" stop-color="#F8C57F"/><stop offset=".6" stop-color="${FUR}"/><stop offset="1" stop-color="#C98338"/></radialGradient>
  <radialGradient id="cream" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#FFFAF1"/><stop offset="1" stop-color="#F3D9B2"/></radialGradient>
  <linearGradient id="ear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8622F"/><stop offset="1" stop-color="#6E3715"/></linearGradient>
  <linearGradient id="limb" gradientUnits="userSpaceOnUse" x1="0" y1="180" x2="0" y2="390"><stop offset="0" stop-color="#F3B96E"/><stop offset="1" stop-color="#DE9A4B"/></linearGradient>
  <linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2FF6B"/><stop offset="1" stop-color="#B9E81C"/></linearGradient>
  <style>.ln{fill:none;stroke:#2B1710;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}</style></defs>`;
const bandana = `<path d="M134 204 Q208 240 282 204 Q286 220 276 230 Q244 250 210 290 Q172 250 140 230 Q130 220 134 204z" fill="url(#band)"/><path d="M134 206 Q208 244 282 206" stroke="#9CC80F" stroke-width="4" fill="none"/><circle cx="209" cy="252" r="9" fill="#111113"/>`;
export function body(pose) {
  if (pose === 'peek') return `${bandana}
    <rect x="22" y="268" width="356" height="66" rx="33" fill="#EFE0C6"/><g fill="#EFE0C6"><circle cx="38" cy="268" r="36"/><circle cx="38" cy="334" r="36"/><circle cx="362" cy="268" r="36"/><circle cx="362" cy="334" r="36"/></g>
    <path d="M60 322 H340" stroke="#D8C39F" stroke-width="8" stroke-linecap="round"/>${paw(140, 270, 24)}${paw(272, 270, 24)}`;
  const tail = `<path d="${pose === 'ruff' ? 'M130 352 C90 366 60 362 36 350' : 'M132 330 C84 330 54 296 60 246'}" stroke="url(#limb)" stroke-width="30" stroke-linecap="round" fill="none"/><circle cx="${pose === 'ruff' ? 34 : 60}" cy="${pose === 'ruff' ? 349 : 244}" r="15" fill="${CREAM}"/>`;
  const torso = `<path d="M146 206 C116 260 116 330 138 360 Q208 384 278 360 C300 330 300 260 270 206z" fill="url(#fur)"/><ellipse cx="208" cy="310" rx="44" ry="56" fill="url(#cream)"/>`;
  const legs = pose === 'ruff'
    ? limb('M150 350 L112 372', 42) + paw(104, 372, 24) + limb('M266 350 L304 372', 42) + paw(312, 372, 24)
    : `<ellipse cx="162" cy="368" rx="36" ry="21" fill="url(#cream)"/><ellipse cx="254" cy="368" rx="36" ry="21" fill="url(#cream)"/>`;
  const arms = {
    idle: limb('M150 246 Q122 286 146 316') + paw(148, 320) + limb('M268 250 Q340 262 362 222') + paw(365, 212),
    good: limb('M150 246 Q104 276 148 304') + paw(152, 306) + limb('M268 252 Q360 290 366 232') + paw(364, 220, 24),
    ruff: limb('M150 246 Q126 296 150 334') + paw(152, 338) + limb('M266 246 Q290 296 266 334') + paw(264, 338),
    nailed: limb('M150 250 Q100 240 74 194') + paw(70, 186) + limb('M268 250 Q318 240 342 194') + paw(346, 186),
  }[pose];
  return tail + torso + legs + bandana + arms;
}
export const dog = (pose = 'idle', attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" ${attrs}>${defs}${pose === 'peek' ? '' : body(pose)}${head(pose)}${pose === 'peek' ? body(pose) : ''}</svg>`;
export const icon = (attrs = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" ${attrs}><rect width="400" height="400" fill="#111113"/>${defs}<g transform="translate(-28 -2) scale(1.1)"><path d="M120 216 C70 270 64 330 64 400 H352 C352 330 346 270 296 216z" fill="url(#fur)"/>${bandana}${head('idle')}</g></svg>`;
