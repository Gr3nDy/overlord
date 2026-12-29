// A wool run you scroll through. Time moves the players, the scroll moves the camera.
{
const $ = i => document.getElementById(i), RAD = Math.PI / 180, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => (t = clamp(t), t * t * (3 - 2 * t));
const SKINS = ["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"];
const ACCENT = 0xa3120c, INK = 0xfff6e6, SHADE = 0x7a0e09;
// ---- capes and hats, the same dots and boxes as in the mod
const HELM = ['h......h', 'hh.aa.hh', '.aaaaaa.', 'aaaaaaaa', 'akkaakka', 'akraarka', '.aakkaa.', '..aaaa..', '..kaak..'];
const FELD = ["2E1F0F 291C0A 4B4B4B 4B4B4B 4B4B4B 4B4B4B 241708 261A0A", "2B1F0D 332412 4B4B4B 4B4B4B 4B4B4B 4B4B4B 422912 402914", "BD8F73 C79680 585858 585858 5E5E5E 5E5E5E BD8C73 BD8F73", "AB7D66 AD806E 5E5E5E 5E5E5E 5E5E5E 5E5E5E 9C735C BA8A73", "4D4F8A B57A66 560000 5E5E5E 5E5E5E 560000 BA8A73 4C4F89", "B88273 6B4030 5E5E5E 303030 303030 5E5E5E 6B4030 BF876B", "784236 784236 393939 393939 393939 393939 784236 784236", "825438 825438 4B4B4B 4B4B4B 474747 4B4B4B 7A4F33 82543B"];
const CAPES = {
  Overlord(x, y) { const c = y >= 3 && y < 12 && x > 0 && x < 9 ? HELM[y - 3][x - 1] : '.'; return { h: 0xf04a3c, a: 0xf1eadc, k: 0x0c0a0a, r: 0xff2a17, '.': 0x2a1210 }[c]; },
  Stormcloud(x, y) { const c = y > 5 && y < 10 && x > 0 && x < 9 && !(y == 6 && (x < 4 || x > 6) || y == 7 && (x < 2 || x > 7)); return c ? 0xf4f7fa : y > 10 && y < 14 && (x + y) % 3 == 0 ? 0x5f9be0 : 0x6f7f95; },
  Wool: (x, y) => [0xd8433d, 0xe9b52c, 0x6cbf3a, 0x3f7fd8, 0x8a45c4, 0xe87d2a][((x / 5 | 0) + (y >> 2) * 2 + (y >> 3)) % 6],
  Teams: x => x == 4 || x == 5 ? 0xf3f3f6 : x < 4 ? 0x3d62c9 : 0xc93d3d,
  Stripes: (x, y) => (x + y) % 6 < 3 ? 0x2a2524 : ACCENT,
  Night: (x, y) => '2,2 7,3 4,6 8,8 1,9 5,11 3,13 7,14'.split(' ').includes(x + ',' + y) ? 0xffe9a8 : y > 11 ? 0x241f4a : 0x171733,
  'Chopped Feldywn': (x, y) => y > 3 && y < 12 && x > 0 && x < 9 ? parseInt(FELD[y - 4].split(' ')[x - 1], 16) : 0x5a1414
};
const HATS = {
  Cap: h => h.box(-4.6, -8.8, -4.6, 9.2, 3.8, 9.2, ACCENT).box(-4.2, -5.6, -8.4, 8.4, .8, 4, SHADE).box(-1.5, -8, -4.8, 3, 1.8, .4, INK).box(-.6, -9.2, -.6, 1.2, .5, 1.2, SHADE),
  Crown(h) {
    const g = 0xf2c14e;
    h.box(-4.8, -9.2, -4.8, 9.6, 2.6, 1, g).box(-4.8, -9.2, 3.8, 9.6, 2.6, 1, g).box(-4.8, -9.2, -3.8, 1, 2.6, 7.6, g).box(3.8, -9.2, -3.8, 1, 2.6, 7.6, g);
    for (let x = 0; x < 3; x++) for (let z = 0; z < 3; z++) if (x != 1 || z != 1) h.box(-4.8 + x * 4.1, x == 1 || z == 1 ? -11.4 : -10.8, -4.8 + z * 4.1, 1.4, 2.4, 1.4, g);
    h.box(-.8, -8.7, -5, 1.6, 1.6, .3, 0xd8433d).box(-3.6, -8.4, -5, 1, 1, .3, 0x3f7fd8).box(2.6, -8.4, -5, 1, 1, .3, 0x3f7fd8);
  },
  Headband: h => h.box(-4.6, -6.4, -4.6, 9.2, 1.7, 9.2, 0xd8433d).box(-1.4, -6.6, 4.5, 2.8, 2, .8, 0xb83430).box(-2.2, -5, 5, 1.2, 5.4, .9, 0xd8433d).box(.9, -5, 5, 1.2, 4.2, .9, 0xb83430),
  Halo(h) { for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, b = (i + 1.05) * Math.PI / 8; h.bar(Math.cos(a) * 4.6, Math.sin(a) * 4.6, Math.cos(b) * 4.6, Math.sin(b) * 4.6, -11.5, 1.1, 0xffe48a); } },
  Wool(h) {
    h.box(-5, -12.4, -5, 10, 7.6, 10, 0x8a45c4);
    for (const s of [-1, 1]) h.box(-3, -10.6, s * 5.05 - .1, 2, 1, .2, 0x7636ad).box(1, -8, s * 5.05 - .1, 2.4, 1, .2, 0x7636ad).box(s * 5.05 - .1, -9.6, -2, .2, 1, 2.4, 0x7636ad).box(s * 5.05 - .1, -11.4, 1.4, .2, 1, 2, 0xa463dc);
  },
  Miner: h => h.box(-4.7, -9, -4.7, 9.4, 4, 9.4, 0xe9b52c).box(-1, -9.7, -4.7, 2, .8, 9.4, 0xc9971c).box(-5.2, -5.6, -6, 10.4, .8, 11.4, 0xc9971c).box(-1.5, -8.6, -5.8, 3, 2.8, 1.2, 0x5a504b).box(-1, -8.1, -6, 2, 1.8, .3, 0xfff6cf)
};


// Gr3nDy has the wool. The others want it back.
const PEOPLE = [
  { name: 'Gr3nDy', slim: true, cape: 'Overlord', hat: 'Headband', ride: 'Skateboard', hold: 'wool' },
  { name: 'DangerMode', slim: true, cape: 'Night', hat: 'Miner', ride: 'Hoverboard', hold: 'sword' },
  { name: 'feldwyn', cape: 'Chopped Feldywn', hat: 'Cap', ride: 'Bicycle', hold: 'bow' },
  { name: 'i_top_1', cape: 'Teams', hat: 'Crown', ride: 'Shopping cart', hold: 'sword' },
  { name: 'Trionaf', cape: 'Stripes', hat: 'Halo', ride: 'Delivery scooter', hold: 'sword' }
];
const ORDER = [0, 4, 1, 3, 2];
PEOPLE.forEach((p, i) => { p.img = new Image(); p.img.src = 'data:image/png;base64,' + SKINS[ORDER[i]]; });
// Their heads in the kill feed.
for (const c of document.querySelectorAll('canvas[data-head]')) {
  const p = PEOPLE.find(q => q.name == c.dataset.head), d = () => { const g = c.getContext('2d'); c.width = c.height = 8; g.drawImage(p.img, 8, 8, 8, 8, 0, 0, 8, 8); g.drawImage(p.img, 40, 8, 8, 8, 0, 0, 8, 8); };
  p.img.complete && p.img.naturalWidth ? d() : p.img.addEventListener('load', d);
}

// ---- the text of each act comes and goes with the scroll
const film = $('film'), acts = [...film.querySelectorAll('.act')], LAST = acts.length - 1;
let s = 0, H = innerHeight, W = innerWidth, span = 1, top0 = 0;
const measure = () => { W = document.documentElement.clientWidth; H = $('view').clientHeight; const r = film.getBoundingClientRect(); top0 = r.top + scrollY; span = r.height - H; };
const want = () => clamp((scrollY - top0) / span) * LAST;
const words = () => {
  acts.forEach((a, i) => {
    const d = s - i, on = i == 0 ? d < .36 : i == LAST ? d > -.3 : Math.abs(d) < .36, k = i == 0 && d < 0 || i == LAST && d > 0 ? 0 : d;
    a.classList.toggle('on', on); a.classList.toggle('past', d > 0 && !on); a.inert = !on; a.style.setProperty('--d', calm ? 0 : k.toFixed(3));
  });
  $('view').style.setProperty('--bars', calm ? 0 : (clamp(s / .5) * clamp((LAST - s) / .5)).toFixed(3));
  $('nav').classList.toggle('solid', scrollY > top0 + span + 4);
};
addEventListener('resize', () => { measure(); words(); }); addEventListener('load', measure); measure(); s = want(); words();

const start = () => {
  const T = THREE, gl = new T.WebGLRenderer({ canvas: $('gl'), antialias: true, powerPreference: 'high-performance' });
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .1, 900), world = new T.Group(); scene.add(world);
  const BACK = new T.Color(0x3d0d0b), FRONT = new T.Color(0xc4451f); scene.fog = new T.Fog(0x3d0d0b, 26, 118);
  const seed = n => () => { n = n * 16807 % 2147483647; return n / 2147483647; };

  // ---- textures of 16 by 16 dots, painted here
  const tile = (f, glow) => {
    const c = document.createElement('canvas'), g = c.getContext('2d'), r = seed(91), h = v => '#' + Math.max(0, Math.min(0xffffff, v)).toString(16).padStart(6, '0'); c.width = c.height = 16;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const [col, k] = f(x, y, r); g.fillStyle = h(([16, 8, 0]).reduce((a, b) => a | Math.min(255, (col >> b & 255) * k | 0) << b, 0)); g.fillRect(x, y, 1, 1); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.NearestFilter; t.minFilter = T.NearestMipmapLinearFilter;
    return new T.MeshBasicMaterial({ map: t, vertexColors: true, fog: !glow });
  };
  const n = (r, a = .16) => 1 - a + r() * a * 1.4;
  const EDGE = [3, 4, 3, 2, 4, 5, 3, 3, 2, 4, 4, 3, 5, 3, 2, 3];
  const MATS = {
    grass: tile((x, y, r) => [0x7d8a3c, n(r, .24)]), side: tile((x, y, r) => y < EDGE[x] ? [0x7d8a3c, n(r, .24)] : [0x80573a, n(r, .22)]), dirt: tile((x, y, r) => [0x80573a, n(r, .22)]),
    stone: tile((x, y, r) => [0x8a8180, n(r, .16)]), brick: tile((x, y, r) => [0x968c89, (y % 8 == 7 || (x + (y > 7 ? 8 : 0)) % 16 == 15 ? .58 : y % 8 == 0 ? 1.12 : 1) * n(r, .1)]),
    plank: tile((x, y, r) => [0xb0834c, (y % 4 == 3 ? .66 : 1) * ((x + (y >> 2) * 5) % 16 == 0 ? .72 : 1) * n(r, .1)]), log: tile((x, y, r) => [0x5c4430, (x % 4 == 0 ? .74 : 1) * n(r, .16)]),
    leaf: tile((x, y, r) => [r() < .2 ? 0x3c4620 : 0x6a7a30, n(r, .34)]), path: tile((x, y, r) => [r() < .3 ? 0x86705a : 0xab9576, n(r, .2)]),
    red: tile((x, y, r) => [0xd0281c, ((x + y * 3) % 5 == 0 ? .86 : 1) * n(r, .1)]), bone: tile((x, y, r) => [0xf1eadc, ((x + y * 3) % 5 == 0 ? .9 : 1) * n(r, .07)]), black: tile((x, y, r) => [0x2b2425, ((x + y * 3) % 5 == 0 ? .84 : 1) * n(r, .1)]),
    lamp: tile((x, y, r) => x == 0 || y == 0 || x == 15 || y == 15 ? [0x6a3a22, 1] : [0xffb45e, n(r, .14)], true)
  };
  const NAMES = ['', ...Object.keys(MATS)], ID = Object.fromEntries(NAMES.map((k, i) => [k, i]));

  // ---- one stretch of the map. It repeats, so the run never ends.
  const L = 96, X0 = -36, XN = 73, Y0 = -20, YN = 46, cell = new Uint8Array(XN * YN * L), GAPS = [[28, 46], [84, 96]];
  const at = (x, y, z) => x < X0 || y < Y0 || x >= X0 + XN || y >= Y0 + YN ? 0 : cell[(x - X0) + XN * ((y - Y0) + YN * (((z % L) + L) % L))];
  const put = (x, y, z, k) => { if (x >= X0 && y >= Y0 && x < X0 + XN && y < Y0 + YN) cell[(x - X0) + XN * ((y - Y0) + YN * (((z % L) + L) % L))] = ID[k] || 0; };
  const fill = (x, y, z, X, Y, Z, k) => { for (let a = x; a <= X; a++) for (let b = y; b <= Y; b++) for (let c = z; c <= Z; c++) put(a, b, c, k); };
  const rnd = seed(4207);
  const island = (cx, cz, rx, rz, y, deep, z0 = -1e9, z1 = 1e9) => {
    const w = [rnd() * 6, rnd() * 6, rnd() * 6];
    for (let x = Math.floor(cx - rx - 2); x <= cx + rx + 2; x++) for (let z = Math.floor(cz - rz - 2); z <= cz + rz + 2; z++) {
      if (z < z0 || z > z1) continue;
      const a = Math.atan2(z - cz, x - cx), d = Math.hypot((x - cx) / rx, (z - cz) / rz) * (1 + .1 * Math.sin(a * 3 + w[0]) + .07 * Math.sin(a * 5 + w[1])); if (d > 1) continue;
      const h = Math.max(1, Math.round(deep * (1 - d * d) * (.75 + .4 * Math.sin(x * .9 + w[2]) * Math.cos(z * .8)) + rnd() * 2));
      for (let k = 0; k <= h; k++) put(x, y - 1 - k, z, k == 0 ? 'grass' : k < 3 ? 'dirt' : 'stone');
    }
  };
  const tree = (x, y, z, h = 5) => {
    for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) for (let b = -2; b <= 1; b++) { const r = b < 0 ? 2 : 1; if (Math.abs(a) <= r && Math.abs(c) <= r && !(Math.abs(a) == r && Math.abs(c) == r && (b == 1 || rnd() < .5))) put(x + a, y + h + b, z + c, 'leaf'); }
    fill(x, y, z, x, y + h - 1, z, 'log');
  };
  const lamp = (x, y, z) => { fill(x, y, z, x, y + 2, z, 'log'); put(x, y + 3, z, 'lamp'); };
  island(0, 13, 14, 18, 0, 13, 0, 27); island(0, 54, 13, 11, 0, 12, 47, 62); island(0, 77, 13, 10, 0, 12, 70, 83);
  for (let z = 0; z < L; z++) if (!GAPS.some(([a, b]) => z >= a && z < b) && (z < 63 || z > 69)) fill(-2, -2, z, 2, -2, z, 'dirt'), fill(-2, -1, z, 2, -1, z, 'path');
  // a wooden bridge
  for (let z = 62; z < 71; z++) { fill(-2, -1, z, 2, -1, z, 'plank'); if (z % 4 == 2) for (const x of [-3, 3]) { fill(x, -4, z, x, 1, z, 'log'); put(x, 2, z, 'lamp'); } fill(-3, -1, z, -3, -1, z, 'log'); fill(3, -1, z, 3, -1, z, 'log'); }
  // the gate, with a banner on each side
  for (const m of [-1, 1]) {
    const q = (x, y, z, X, Y, Z, k) => fill(Math.min(m * x, m * X), y, z, Math.max(m * x, m * X), Y, Z, k);
    q(7, 0, 53, 9, 9, 56, 'brick'); q(6, 7, 53, 6, 8, 56, 'brick'); q(0, 8, 53, 5, 8, 56, 'brick');
    for (let x = 1; x < 10; x += 2) { q(x, x < 7 ? 9 : 10, 53, x, x < 7 ? 9 : 10, 53, 'brick'); q(x, x < 7 ? 9 : 10, 56, x, x < 7 ? 9 : 10, 56, 'brick'); }
    q(7, 2, 57, 9, 7, 57, 'red'); q(8, 3, 57, 8, 6, 57, 'bone'); q(7, 2, 52, 9, 7, 52, 'red'); q(8, 3, 52, 8, 6, 52, 'black'); q(6, 0, 57, 6, 0, 57, 'lamp'); q(6, 0, 52, 6, 0, 52, 'lamp');
    // broken posts where the bridge has to be built
    for (const z of [27, 47, 83, 1]) { q(6, 0, z, 6, 0, z, 'brick'); q(6, 1, z, 6, 1, z, 'lamp'); }
  }
  // the wool room, off to the side
  fill(-12, 0, 73, -9, 4, 78, 'brick'); fill(-11, 0, 74, -8, 3, 77, ''); fill(-10, 0, 75, -10, 0, 76, 'black'); fill(-10, 1, 75, -10, 1, 76, 'red'); fill(-12, 5, 73, -12, 5, 78, 'brick'); put(-9, 5, 73, 'lamp'); put(-9, 5, 78, 'lamp');
  for (const [x, z, h] of [[10, 6, 5], [-10, 10, 6], [11, 20, 5], [-9, 20, 4], [9, 74, 5], [10, 80, 6]]) tree(x, 0, z, h);
  lamp(6, 0, 12); lamp(-6, 0, 17); lamp(6, 0, 76);
  for (const [x, z, k] of [[-8, 4, 'red'], [8, 15, 'black'], [-9, 58, 'bone'], [9, 60, 'red']]) { fill(x, 0, z, x, 2, z, k); fill(x, 0, z + 1, x, 0, z + 1, k); }
  for (const [x, z, r, y, d, t] of [[26, 10, 8, 3, 12, 1], [-26, 28, 9, -4, 13, 1], [24, 40, 6, 7, 9, 1], [-23, 60, 7, 6, 10, 1], [27, 66, 8, -5, 11, 1], [-28, 88, 8, 1, 12, 1], [20, 92, 5, 9, 8, 0], [-19, 44, 4, 11, 7, 0], [17, 34, 3, -6, 6, 0], [-15, 92, 3, -5, 5, 0]]) {
    island(x, z, r, r, y, d);
    if (t) { tree(x + 2, y, z - 2, 5); tree(x - 3, y, z + 2, 4); lamp(x, y, z); } else for (let k = 0; k < 6; k++) put(x, y + k, z, k % 2 ? 'bone' : 'red');
  }

  // Sides that can be seen, with darker corners as in the game. The low sun is ahead, at +z.
  const DIRS = [[0, 0, 1, 1.2, .84, .6], [0, 0, -1, .4, .31, .36], [1, 0, 0, .74, .56, .5], [-1, 0, 0, .66, .5, .47], [0, 1, 0, 1.02, .82, .7], [0, -1, 0, .3, .21, .23]], buf = {};
  for (let z = 0; z < L; z++) for (let y = Y0; y < Y0 + YN; y++) for (let x = X0; x < X0 + XN; x++) {
    const id = at(x, y, z); if (!id) continue;
    DIRS.forEach(([a, b, c, lr, lg, lb]) => {
      if (at(x + a, y + b, z + c)) return;
      let k = NAMES[id]; if (k == 'grass' && !b) k = 'side'; if (k == 'grass' && b < 0) k = 'dirt';
      const o = buf[k] || (buf[k] = { p: [], c: [], u: [], i: [] }), m = o.p.length / 3, U = a ? [0, 0, -a] : [b ? 1 : c, 0, 0], V = b ? [0, 0, -b] : [0, 1, 0], ao = [];
      for (const [e, f] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        const eu = e * 2 - 1, fv = f * 2 - 1, q = (g, h) => at(x + a + U[0] * g + V[0] * h, y + b + U[1] * g + V[1] * h, z + c + U[2] * g + V[2] * h) ? 1 : 0, s1 = q(eu, 0), s2 = q(0, fv), l = [1, .8, .64, .5][s1 && s2 ? 3 : s1 + s2 + q(eu, fv)];
        ao.push(l); for (let j = 0; j < 3; j++) o.p.push([x, y, z][j] + .5 + ([a, b, c][j] + U[j] * eu + V[j] * fv) / 2);
        const g = k == 'lamp' ? 1.15 : 0; o.c.push(g || lr * l, g || lg * l, g || lb * l); o.u.push(e, f);
      }
      o.i.push(...(ao[0] + ao[2] > ao[1] + ao[3] ? [0, 1, 2, 0, 2, 3] : [1, 2, 3, 1, 3, 0]).map(v => v + m));
    });
  }
  const parts = Object.entries(buf).map(([k, o]) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(o.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(o.c, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(o.u, 2)); g.setIndex(o.i); g.computeBoundingSphere(); return [g, MATS[k]]; });
  const chunks = [0, 1, 2, 3].map(() => { const c = new T.Group(); for (const [g, m] of parts) c.add(new T.Mesh(g, m)); c.position.x = -.5; world.add(c); return c; });

  // ---- blocks that Gr3nDy puts down over the gaps
  const cube = far => { const light = 1, g = new T.BoxGeometry(1, 1, 1), c = [], F = far ? [.5, .42, .85, .2, 1, .2].map(v => [v, v * .92, v * .9]) : [[.74, .56, .5], [.66, .5, .47], [1.02, .82, .7], [.3, .21, .23], [1.2, .84, .6], [.4, .31, .36]]; for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) c.push(...F[f].map(v => v * light)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g; };
  const laid = [MATS.red, MATS.bone].map(m => { const i = new T.InstancedMesh(cube(), m, 400); i.frustumCulled = false; world.add(i); return i; });

  // ---- the sky, the sun, clouds, and the skull that watches
  const sky = new T.Mesh(new T.SphereGeometry(600, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 d;void main(){vec3 n=normalize(d);float f=smoothstep(-.55,.95,n.z),h=max(0.,n.y);vec3 low=mix(vec3(.24,.05,.043),vec3(.93,.36,.13),f*f),mid=mix(vec3(.12,.028,.03),vec3(.56,.1,.06),f),hi=mix(vec3(.035,.018,.024),vec3(.1,.03,.045),f);vec3 c=mix(low,mid,smoothstep(0.,.22,h));c=mix(c,hi,smoothstep(.14,.62,h));if(n.y<0.)c=mix(low,vec3(.09,.02,.022),smoothstep(0.,.45,-n.y));gl_FragColor=vec4(c,1.);}' }));
  sky.renderOrder = -9; scene.add(sky);
  const far = new T.Group(); scene.add(far);
  const glowMap = (() => { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 64; const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.3, 'rgba(255,255,255,.4)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
  const glow = (parent, color, size, x, y, z, o = 1) => { const p = new T.Sprite(new T.SpriteMaterial({ map: glowMap, color, transparent: true, opacity: o, blending: T.AdditiveBlending, depthWrite: false, fog: false })); p.scale.setScalar(size); p.position.set(x, y, z); parent.add(p); return p; };
  const sun = new T.Mesh(new T.PlaneGeometry(52, 52), new T.MeshBasicMaterial({ color: 0xffe2b0, fog: false })); sun.position.set(-30, 34, 420); sun.rotation.y = Math.PI; far.add(sun); glow(far, 0xff7a34, 260, -30, 34, 410, .8);
  const stars = new T.BufferGeometry(), sp = []; for (let i = 0; i < 260; i++) { const a = rnd() * 6.28, e = .3 + rnd() * 1.1; sp.push(Math.sin(a) * Math.cos(e) * 520, Math.sin(e) * 520, -Math.abs(Math.cos(a) * Math.cos(e) * 520)); }
  stars.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); far.add(new T.Points(stars, new T.PointsMaterial({ color: 0xffc9b0, size: 2, sizeAttenuation: false, transparent: true, opacity: .5, fog: false })));
  const M4 = new T.Matrix4(), QI = new T.Quaternion(), V3 = (x, y, z) => new T.Vector3(x, y, z), COL = new T.Color();
  const skull = new T.Group(), eyes = []; far.add(skull);
  {
    const c = document.createElement('canvas'), g = c.getContext('2d'), N = 48; c.width = N; c.height = 46; g.scale(.75, .75);
    for (const [col, d] of [['#241012', 'M15 30C3 28-2 14 3 0 7 11 13 16 25 15ZM49 30C61 28 66 14 61 0 57 11 51 16 39 15Z'], ['#f1eadc', 'M32 9C19 9 11 18 11 30 11 37 14 41 19 44V54L23.5 59H40.5L45 54V44C50 41 53 37 53 30 53 18 45 9 32 9Z'], ['#0c0506', 'M14.5 29 30 36 28 45.5 19.5 44ZM49.5 29 34 36 36 45.5 44.5 44ZM32 45 34.8 50H29.2ZM26.2 53H28.4V59H26.2ZM35.6 53H37.8V59H35.6Z'], ['#ff2a17', 'M18.5 34 27.5 38.2 26 42.3 21 41.3ZM45.5 34 36.5 38.2 38 42.3 43 41.3Z']]) { g.fillStyle = col; g.fill(new Path2D(d)); }
    const px = g.getImageData(0, 0, N, 46).data, list = []; let r = seed(77);
    for (let y = 0; y < 46; y++) for (let x = 0; x < N; x++) {
      const i = (y * N + x) * 4; if (px[i + 3] < 128) continue;
      const R = px[i], eye = R > 170 && px[i + 1] < 90, bone = px[i + 1] > 120, hole = !eye && !bone && y > 20 && x > 8 && x < 40, u = (x - 23.5) / 16, v = (y - 22) / 19, dome = Math.sqrt(Math.max(0, 1 - u * u * .9 - v * v * .7));
      list.push([x, y, hole ? 2 : eye ? 3.4 : bone ? Math.round(4 + dome * 9) : 3 + Math.round(Math.abs(x - 23.5) / 8), eye, bone, hole, r()]);
    }
    const body = new T.InstancedMesh(cube(true), new T.MeshBasicMaterial({ vertexColors: true, fog: false }), list.length), red = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0xff3a20, fog: false }), list.length); let a = 0, b = 0;
    for (const [x, y, d, eye, bone, hole, q] of list) {
      M4.compose(V3(x - 23.5, 45 - y, d / 2), QI, V3(1.01, 1.01, d));
      if (eye) red.setMatrixAt(b++, M4); else { body.setMatrixAt(a, M4); body.setColorAt(a++, COL.set(bone ? 0xe6cdb8 : hole ? 0x120304 : 0x240a0b).multiplyScalar((bone ? .52 + d / 13 * .42 : 1) * (.93 + q * .1))); }
    }
    body.count = a; red.count = b; body.frustumCulled = red.frustumCulled = false; skull.add(body, red);
    for (const x of [-6.6, 6.6]) eyes.push(glow(skull, 0xff2210, 22, x, 17, 6), glow(skull, 0xff5a30, 9, x, 17, 7));
    skull.scale.setScalar(1.28); skull.position.set(-20, 6, -150);
  }
  const clouds = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ color: 0xff8a66, transparent: true, opacity: .2, depthWrite: false, fog: false }), 46);
  for (let i = 0; i < 46; i++) { M4.compose(V3((rnd() - .5) * 420, 58 + (i % 3) * 3, (rnd() - .5) * 480), QI, V3(12 + (rnd() * 5 | 0) * 8, 4, 10 + (rnd() * 4 | 0) * 6)); clouds.setMatrixAt(i, M4); } clouds.frustumCulled = false; far.add(clouds);

  // ---- bodies. y is down in here, as in the game, and they look to -z before being turned over.
  const FACE = [1.06, .5, .72, .72, 1.02, .42];
  class Shape {
    p = []; c = []; u = []; i = [];
    quad(a, col, li, uv) {
      const m = this.p.length / 3; a.forEach((q, k) => { this.p.push(...q); this.c.push((col >> 16 & 255) / 255 * li * 1.04, (col >> 8 & 255) / 255 * li * .96, (col & 255) / 255 * li * .92); this.u.push(...(uv ? uv[k] : [0, 0])); });
      this.i.push(m, m + 1, m + 2, m, m + 2, m + 3); return this;
    }
    box(x, y, z, w, h, d, col, a) {
      const X = x + w, Y = y + h, Z = z + d, f = a && ((u, v, uw, vh) => [[u, v], [u + uw, v], [u + uw, v + vh], [u, v + vh]].map(([e, b]) => [e / a[2], 1 - b / a[3]])), [u, v, , , A = w, B = h, D = d] = a || [];
      this.quad([[x, y, z], [X, y, z], [X, Y, z], [x, Y, z]], col, FACE[0], f && f(u + D, v + D, A, B)).quad([[X, y, Z], [x, y, Z], [x, Y, Z], [X, Y, Z]], col, FACE[1], f && f(u + D + A + D, v + D, A, B));
      this.quad([[x, y, Z], [x, y, z], [x, Y, z], [x, Y, Z]], col, FACE[2], f && f(u, v + D, D, B)).quad([[X, y, z], [X, y, Z], [X, Y, Z], [X, Y, z]], col, FACE[3], f && f(u + D + A, v + D, D, B));
      return this.quad([[x, y, Z], [X, y, Z], [X, y, z], [x, y, z]], col, FACE[4], f && f(u + D, v, A, D)).quad([[x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z]], col, FACE[5], f && f(u + D + A, v, A, D));
    }
    bar(x1, z1, x2, z2, y, t, col) {
      const l = Math.hypot(x2 - x1, z2 - z1), a = (z2 - z1) / l * t / 2, b = -(x2 - x1) / l * t / 2, h = t / 2, r = [[x1, z1], [x2, z2]], P = (e, q, v) => [r[e][0] + a * q, y + h * v, r[e][1] + b * q];
      for (const v of [-1, 1]) this.quad([P(0, -1, v), P(1, -1, v), P(1, 1, v), P(0, 1, v)], col, v < 0 ? 1 : .6);
      for (const q of [-1, 1]) this.quad([P(0, q, -1), P(1, q, -1), P(1, q, 1), P(0, q, 1)], col, .8); return this;
    }
    mesh(mat) { const g = new T.BufferGeometry(), f = (k, a, b) => g.setAttribute(k, new T.Float32BufferAttribute(a, b)); f('position', this.p, 3); f('color', this.c, 3); f('uv', this.u, 2); g.setIndex(this.i); return new T.Mesh(g, mat); }
  }
  const texture = img => { const t = new T.Texture(img); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; const f = () => t.needsUpdate = true; img.complete === false ? img.addEventListener('load', f) : f(); return t; };
  const grain = tile((x, y, r) => [0xffffff, [1, 1, .965, .965, .925, .886][r() * 6 | 0]]).map, both = { vertexColors: true, side: T.DoubleSide };
  const flat = new T.MeshBasicMaterial(both), solid = new T.MeshBasicMaterial({ ...both, map: grain }), glass = new T.MeshBasicMaterial({ ...both, map: grain, transparent: true });
  const HOLD = {
    sword() { const q = new Shape(), d = (a, b, c) => q.box(-.5, -b, -a - 1, 1, 1, 1, c); for (let i = 0; i < 4; i++) d(i, i, i ? 0x6b4a2c : 0x39383f); for (const [a, b] of [[3, 6], [4, 5], [5, 4], [6, 3], [4, 4], [5, 5]]) d(a, b, 0x5b5d66); for (let i = 5; i < 15; i++) { d(i, i + 1, 0xc3ced6); d(i + 1, i, 0x9fabb5); if (i > 5) d(i, i, 0xf2f7fa); } d(15, 15, 0xf2f7fa); return q; },
    bow() { const q = new Shape(); for (let t = -7; t <= 7; t++) q.box(-.5, 3.6 - t * t / 13, t - .5, 1, 1.3, 1, Math.abs(t) < 2 ? 0x4d331d : 0x8a5f35).box(-.15, -.6, t - .5, .3, .3, 1, 0xe6e0d4); return q; },
    wool: () => new Shape().box(-2.8, -1, -5.4, 5.6, 5.6, 5.6, 0xd8281c)
  };
  const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0)), unpack = ([v, i]) => {
    v = bytes(v); i = bytes(i); const m = v.length / 14, d = new DataView(v.buffer), p = new Float32Array(m * 3), u = new Float32Array(m * 2), c = new Uint8Array(m * 4); let clear = false;
    for (let k = 0; k < m; k++) { for (let j = 0; j < 3; j++) p[k * 3 + j] = d.getInt16(k * 14 + j * 2, true) / 500; for (let j = 0; j < 2; j++) u[k * 2 + j] = d.getInt16(k * 14 + 6 + j * 2, true) / 8000; for (let j = 0; j < 4; j++) c[k * 4 + j] = v[k * 14 + 10 + j]; if (c[k * 4 + 3] < 255) clear = true; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('uv', new T.BufferAttribute(u, 2)); g.setAttribute('color', new T.BufferAttribute(c, 4, true)); g.setIndex(new T.BufferAttribute(new Uint16Array(i.buffer), 1)); return new T.Mesh(g, clear ? glass : solid);
  };
  const U = .9375 / 16, G = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.order = 'ZYX'; parent.add(g); return g; };
  const shade = new T.MeshBasicMaterial({ color: 0, transparent: true, opacity: .38, depthWrite: false });
  PEOPLE.forEach((p, k) => {
    p.skin = new T.MeshBasicMaterial({ map: texture(p.img), alphaTest: .1, ...both });
    p.root = new T.Group(); p.root.scale.setScalar(U); world.add(p.root); p.shadow = new T.Mesh(new T.CircleGeometry(1, 20), shade); p.shadow.rotation.x = -Math.PI / 2; p.root.add(p.shadow);
    const flip = G(p.root); flip.scale.set(1, -1, -1); p.rideAt = G(flip); p.rideAt.rotation.y = Math.PI / 2; p.lift = G(flip); p.body = G(p.lift, 0, -24, 0);
    const part = (g, u, v, u2, v2, b, e) => { const [x, y, z, w, h, d] = b; g.add(new Shape().box(...b, 0xffffff, [u, v, 64, 64]).mesh(p.skin), new Shape().box(x - e, y - e, z - e, w + 2 * e, h + 2 * e, d + 2 * e, 0xffffff, [u2, v2, 64, 64, w, h, d]).mesh(p.skin)); return g; };
    const a = p.slim ? 3 : 4, ay = p.slim ? 2.5 : 2;
    p.head = part(G(p.body), 0, 0, 32, 0, [-4, -8, -4, 8, 8, 8], .5); part(G(p.body), 16, 16, 16, 32, [-4, 0, -2, 8, 12, 4], .25);
    p.armR = part(G(p.body, -5, ay), 40, 16, 40, 32, [p.slim ? -2 : -3, -2, -2, a, 12, 4], .25); p.armL = part(G(p.body, 5, ay), 32, 48, 48, 48, [-1, -2, -2, a, 12, 4], .25);
    p.legR = part(G(p.body, -1.9, 12), 0, 16, 0, 32, [-2, 0, -2, 4, 12, 4], .25); p.legL = part(G(p.body, 1.9, 12), 16, 48, 0, 48, [-2, 0, -2, 4, 12, 4], .25);
    p.hand = G(p.armR, p.slim ? -.5 : -1, 9.4, 0); p.hand.add(HOLD[p.hold]().mesh(flat));
    p.capeAt = G(p.body, 0, 0, 2); const back = G(p.capeAt); back.rotation.y = Math.PI;
    const dot = CAPES[p.cape], c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 64; c.height = 32;
    const pt = (x, y, v, q = 1) => { g.fillStyle = `rgb(${(v >> 16 & 255) * q | 0},${(v >> 8 & 255) * q | 0},${(v & 255) * q | 0})`; g.fillRect(x, y, 1, 1); };
    for (let y = 0; y < 16; y++) { for (let x = 0; x < 10; x++) { pt(1 + x, 1 + y, dot(x, y)); pt(12 + x, 1 + y, dot(0, y), .65); } pt(0, 1 + y, dot(0, y)); pt(11, 1 + y, dot(9, y)); } for (let x = 0; x < 10; x++) { pt(1 + x, 0, dot(x, 0)); pt(11 + x, 0, dot(x, 15)); }
    const cp = new Shape().box(-5, 0, -1, 10, 16, 1, 0xffffff, [0, 0, 64, 32]).mesh(new T.MeshBasicMaterial({ map: texture(c), ...both, color: 0xffffff })); back.add(cp); cp.material.color.setScalar(.95);
    const hat = G(p.head, 0, -4, 0), hs = new Shape(); hat.scale.setScalar(1.1); HATS[p.hat](hs); const hm = hs.mesh(flat); hm.position.y = 4; hat.add(hm);
    p.w = 0; p.aim = 0; p.hit = 0; p.roll = 0; p.x = OFF_X[k]; p.z = OFF_Z[k]; p.air = 0;
    const l = document.createElement('script'); l.src = 'rides/' + p.ride.toLowerCase().replace(' ', '-') + '.js?v=136';
    l.onload = () => { const r = p.r = self.RIDES[p.ride]; p.rideAt.add(unpack(r.body), line(r.ink)); p.wheels = r.wheels.map(w => { const m = unpack(w.m); m.add(line(w.ink)); m.position.set(w.x, w.y, 0); p.rideAt.add(m); return [m, w.r]; }); }; document.head.append(l);
  });
  // The dark line around a ride: a larger skin of which only the far side shows.
  const inkSide = new T.MeshBasicMaterial({ vertexColors: true, side: T.FrontSide }); function line(d) { const m = unpack(d); m.material = inkSide; return m; }
  // Names above heads, with the skull that Overlord players get.
  const HELMET = HELM, tags = () => PEOPLE.forEach(p => {
    const c = document.createElement('canvas'), g = c.getContext('2d'), F = '700 40px Figtree,sans-serif'; g.font = F; const w = Math.ceil(g.measureText(p.name).width) + 74; c.width = w; c.height = 60;
    g.fillStyle = 'rgba(8,4,4,.5)'; g.fillRect(0, 0, w, 60); g.font = F; g.fillStyle = p.name == 'Gr3nDy' ? '#ffb3a6' : '#fff6e6'; g.textBaseline = 'middle'; g.fillText(p.name, 62, 31);
    HELMET.forEach((r, y) => [...r].forEach((k, x) => { const f = { h: '#f04a3c', a: '#f1eadc', k: '#0c0a0a', r: '#ff2a17' }[k]; if (f) { g.fillStyle = f; g.fillRect(9 + x * 5, 8 + y * 5, 5, 5); } }));
    const t = new T.CanvasTexture(c); t.minFilter = T.LinearFilter; t.generateMipmaps = false; const q = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })); q.scale.set(w / 60 * .22, .22, 1); world.add(q); p.tag = q;
  });
  document.fonts.load('700 40px Figtree').then(tags, tags);

  // ---- arrows, dust and sparks
  const arrowGeo = new Shape().box(-.4, -.4, -8, .8, .8, 14, 0x9a7446).box(-.7, -.7, 6, 1.4, 1.4, 2, 0xcfd6da).box(-.15, -1.4, -9, .3, 2.8, 3, 0xf1eadc).box(-1.4, -.15, -9, 2.8, .3, 3, 0xf1eadc).mesh(flat).geometry;
  const arrows = [...Array(9)].map(() => { const m = new T.Mesh(arrowGeo, flat); m.scale.setScalar(U); m.visible = false; world.add(m); return { m, t: -1 }; }); let nextArrow = 0, shotAt = 0, shots = 21, hits = 9;
  const BITS = 260, bits = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshBasicMaterial({ fog: true }), BITS), bit = [...Array(BITS)].map(() => ({ l: 0, p: V3(), v: V3(), s: 0, g: 0, m: 1 })); bits.frustumCulled = false; world.add(bits); let nb = 0; for (let i = 0; i < BITS; i++) bits.setColorAt(i, COL.set(0xffffff));
  const spray = (x, y, z, c, k, v, size, g, life) => { for (let i = 0; i < k; i++) { const b = bit[nb]; b.p.set(x + (Math.random() - .5) * .3, y + Math.random() * .1, z + (Math.random() - .5) * .3); b.v.set((Math.random() - .5) * v, Math.random() * v * .8, (Math.random() - .5) * v); b.s = size * (.6 + Math.random() * .7); b.g = g; b.l = b.m = life * (.6 + Math.random() * .6); bits.setColorAt(nb, COL.set(c)); nb = (nb + 1) % BITS; } bits.instanceColor.needsUpdate = true; };

  // ---- where everyone runs in each act: to the side and behind Gr3nDy
  const PLACES = { 3: [[.6, 0], [1.4, -2.7], [-.2, -7.6], [-1.3, -3.6], [1.5, -5]], 5: [[.1, 0], [1.1, -3], [-1.1, -4.7], [1, -7.4], [-.9, -9.6]], 6: [[0, 0], [.35, -1.75], [-1.3, -4.4], [1.4, -4.2], [-.2, -6]], 7: [[0, 0], [1.3, -2.2], [-1.3, -3], [1.1, -5], [-1, -6]] };
  /** The camera of each act: angle around them (0 is in front), distance, height, what it looks at, how wide, and where the text is (-1 left, 1 right). */
  const SHOTS = [
    { a: 14, r: 6.6, y: .95, t: [0, 1.5, -1.4], f: 40, side: -1 }, { a: 150, r: 9, y: 20, t: [0, 0, 5], f: 50, side: 1 }, { a: 72, r: 5.6, y: 1.55, t: [0, 1.15, -1.6], f: 44, side: -1 }, { a: 183, r: 13.6, y: 4.6, t: [.2, .9, 0], f: 36, side: 1 },
    { a: 306, r: 7, y: 1.5, t: [0, .7, -.4], f: 44, side: -1, dip: 3 }, { a: 340, r: 8.6, y: 2, t: [0, .9, -3], f: 38, side: 1 }, { a: 430, r: 5.6, y: 1.3, t: [0, 1.75, -.8], f: 46, side: -1, spin: 150 }, { a: 716, r: 11, y: 2.5, t: [0, 3.6, -8], f: 50, side: 0 }];
  // A tall screen sees less to the sides, so there the camera stays more in front.
  const TALL = { 2: { a: 38, r: 6.6 }, 3: { a: 182 }, 4: { a: 322, r: 7.4 }, 5: { a: 344 }, 6: { a: 396, r: 6.2, spin: 50, t: [0, 1.6, -1.2] }, 7: { t: [0, 2.2, -5], r: 8.5 } };
  const inGap = z => { z = ((z % L) + L) % L; return GAPS.some(([a, b]) => z >= a && z < b); }, soft = z => { z = ((z % L) + L) % L; let v = 0; for (const [a, b] of GAPS) v = Math.max(v, ease((z - a + 1) / 5) * ease((b - z + 1) / 5)); return v; };
  let dist = 14, speed = 6, last = performance.now(), clock = 0, eyesHot = 0, left = 64, placed = null, low = 0; const look = V3();
  let quality = 1, spent = 0, drawn = 0;
  const size = () => { gl.setPixelRatio(Math.min(devicePixelRatio, W < 700 ? 1.6 : 1.75) * quality); gl.setSize(W, H, false); cam.aspect = W / H; };
  addEventListener('resize', size); size();
  const near = (i, w = .5) => clamp(1.4 - Math.abs(s - i) / w * 1.0);   // how much of act i there is

  const step = dt => {
    const act = Math.round(s), slow = calm ? 0 : near(6, .62), ride = s > 4.5 && s < 5.55, aim = s > 2.55 && s < 3.5, go = 1 - Math.exp(-dt * 5);
    speed = mix(speed, calm ? 0 : mix(ride ? 9.5 : 6.4, .3, ease(slow)), 1 - Math.exp(-dt * 4)); const flow = calm ? 0 : clamp(speed / 6, .06, 1.2); clock += dt * flow; dist += speed * dt;
    chunks.forEach((c, i) => { c.position.z = (Math.floor(dist / L) - 1 + i) * L; c.visible = c.position.z < dist + 135 && c.position.z + L > dist - 135; });
    // Blocks appear just before the feet.
    const cnt = [0, 0], front = dist + 1.9 + speed * .1; let under = 0;
    for (let z = Math.floor(dist) - 34; z < front; z++) if (inGap(z)) { under++; for (let x = -1; x < 2; x++) { const k = (((z + x) % 5) + 5) % 5 == 0 ? 1 : 0, q = clamp((front - z - Math.abs(x) * .5) * 1.6), b = q < 1 ? .3 + .7 * q + Math.sin(q * 3.14) * .18 : 1; if (q > 0) { M4.compose(V3(x, -.5, z + .5), QI, V3(b, b, b)); laid[k].setMatrixAt(cnt[k]++, M4); } } }
    laid.forEach((m, i) => { m.count = cnt[i]; m.instanceMatrix.needsUpdate = true; });
    const edge = inGap(Math.floor(front - .01)) ? Math.floor(front - .01) : null; if (edge != null && edge != placed) { if (placed != null) left = left > 2 ? left - 1 : 64; spray(0, .05, edge + .5, 0xe0402c, 4, 2.2, .07, 6, .5); placed = edge; }

    PEOPLE.forEach((p, i) => {
      const P = (PLACES[act] || DEFAULT)[i]; p.x = mix(p.x, P[0], go * .6); p.z = mix(p.z, P[1], go * .6);
      const z = dist + p.z, r = p.r, w = p.w = mix(p.w, ride && r ? 1 : 0, 1 - Math.exp(-dt * 8)), k = ease(w), side = r && r.side ? k : 0, hit = i == 0 ? ease(slow) : 0, leap = i == 1 ? ease(slow) : 0;
      p.aim = mix(p.aim, i == 2 && aim ? 1 : 0, go); p.hit = Math.max(0, p.hit - dt * 3);
      // Now and then they jump while running.
      const j = ((z + i * 5.3) % 17 + 17) % 17, hop = j < 3.6 ? 4 * (j / 3.6) * (1 - j / 3.6) * 1.15 : 0, up = Math.max(hop * (1 - k) * (1 - p.aim) * (1 - Math.max(hit, leap)), hit * .55, leap * 1.05);
      const f = z * 2.35 + i * 1.7, run = (1 - k) * clamp(speed / 4 + .55), legA = Math.cos(f) * 1.05 * run, bob = Math.abs(Math.sin(f)) * .9 * (1 - k) * clamp(speed / 5);
      p.root.position.set(p.x + Math.sin(clock * 1.3 + i * 2) * .12 * (1 - slow), up, z); p.root.rotation.set(0, hit * -.35 + leap * .1, 0); p.body.rotation.x = -(1 - k) * .1 * (1 - hit) * -1 + hit * -.42 + leap * .28;
      const float = r && p.ride == 'Hoverboard' ? Math.sin(clock * 2.6) * .6 * k : 0; p.roll += speed * dt / U * (w > .02 ? 1 : 0);
      p.rideAt.visible = k > .02; p.rideAt.scale.setScalar(Math.max(.01, k)); p.rideAt.position.y = float; if (r) for (const [m, q] of p.wheels) m.rotation.z = p.roll / q;
      p.lift.position.set(0, (r ? r.y * k : 0) + float - bob, r ? -r.x * k : 0); p.lift.rotation.y = side * Math.PI / 2;
      const legs = r ? r.legs * RAD * k : 0, arms = r ? r.arms * RAD * k : 0, pedal = p.ride == 'Bicycle' ? Math.sin(p.roll / 9) * .42 * k : 0, out = r && r.legs < -60 ? .12 * k : 0;
      p.legR.rotation.set(legs + legA + pedal + hit * .5, out, side * .2 + hit * .15); p.legL.rotation.set(legs - legA - pedal - hit * .6 + leap * -.7, -out, -side * .2 - hit * .2);
      // Swings, blocks put down, and the bow.
      const t = (clock * 1.35 + i * .37) % 1.6, swing = p.hold == 'sword' && k < .5 && i == 1 && !slow ? Math.sin(clamp(t / .45) * Math.PI) : 0, build = i == 0 && inGap(Math.floor(front)) && k < .5 ? .5 + .5 * Math.sin(f * 1.5) : 0;
      const hold = p.hold == 'sword' ? -.3 : -.2, tilt = p.body.rotation.x;
      let ax = mix(-legA * .85, arms, k) + hold * (1 - k) - swing * 1.7 - build * 1.1 - leap * 2.5 - hit * .9, bx = mix(legA * .85, arms, k) - hit * 1.5 - leap * .6, ay = -swing * .4, by = 0, az = mix(.08, .55, side) + hit * .7, bz = -mix(.08, .55, side) - hit * .9;
      if (p.aim > .01) { ax = mix(ax, -Math.PI / 2 - tilt, p.aim); bx = mix(bx, -Math.PI / 2 - tilt, p.aim); ay = mix(ay, -.1, p.aim); by = mix(by, .55, p.aim); az *= 1 - p.aim; bz *= 1 - p.aim; }
      p.armR.rotation.set(ax, ay, az); p.armL.rotation.set(bx, by, bz);
      // Gr3nDy looks over the shoulder.
      const back = i == 0 && !k ? ease(Math.sin(clock * .7) * 2 - .9) * .9 * (1 - slow) : 0; p.head.rotation.set(-tilt * .8 + hit * -.3, back - side * 1.05, 0);
      p.capeAt.rotation.x = mix(.12, 1.05 + Math.sin(clock * 9 + i) * .1, clamp(speed / 8 + slow * .45)) * (1 - .25 * k);
      const h = Math.max(p.hit, hit * (.45 + .25 * Math.sin(clock * 5))); p.skin.color.setRGB(1, 1 - h * .62, 1 - h * .66);
      const len = r ? r.len / 2 * k : 0; p.shadow.scale.set(mix(6.4, 5, k) * (1 - up * .3), Math.max(5.4, len) * (1 - up * .3), 1); p.shadow.position.y = -up / U + .25;
      if (p.tag) { p.tag.visible = k < .4 && s > .4 && s < 6.7; p.tag.position.set(p.root.position.x, up + 2.32, z); }
      if (!k && speed > 3 && Math.random() < dt * 9) spray(p.root.position.x, up + .04, z - .2, inGap(Math.floor(z)) ? 0xc0392b : 0xb59a76, 1, 1.4, .075, 5, .5);
    });
    // The archer
    const f = PEOPLE[2]; if (p2(f.aim) && clock > shotAt) {
      shotAt = clock + .62; const a = arrows[nextArrow = (nextArrow + 1) % arrows.length], good = ++shots % 3 != 0; a.t = 0; a.good = good; a.from = V3(f.root.position.x, 1.42, dist + f.z + .8); a.m.visible = true;
      const T1 = .42, g = PEOPLE[0]; a.T = T1; a.to = V3(g.x + (good ? 0 : (Math.random() < .5 ? -1 : 1) * (.7 + Math.random() * .7)), good ? 1.2 : 1.7, dist + (speed) * T1 + (good ? -.2 : .5));
    }
    for (const a of arrows) if (a.t >= 0) {
      a.t += dt * Math.max(flow, .06); const q = a.t / a.T;
      if (a.good && q >= 1) { a.t = -1; a.m.visible = false; hits++; PEOPLE[0].hit = 1; spray(PEOPLE[0].root.position.x, 1.2, dist, 0xffe9a8, 10, 4, .07, 7, .5); eyesHot = 1; }
      else { const e = Math.min(q, 2.4), y = mix(a.from.y, a.to.y, e) + e * (1 - e) * .9; if (y > .1 && q < 2.4) { a.m.position.set(mix(a.from.x, a.to.x, e), y, mix(a.from.z, a.to.z, e)); a.m.rotation.x = -((a.to.y - a.from.y) + (1 - 2 * e) * .9) / (a.to.z - a.from.z); } if (a.t > 4) { a.t = -1; a.m.visible = false; } }
    }
    if (slow > .5 && Math.random() < dt * 11) spray(PEOPLE[0].root.position.x + .1, 1.7, dist - .45, Math.random() < .5 ? 0xffe9a8 : 0xff5a3c, 1, 2.2, .05, 1.2, .8);
    if (Math.random() < dt * 14) { const a = Math.random() * 6.28, r = 3 + Math.random() * 13; spray(Math.sin(a) * r, Math.random() * 6 - 1, dist + Math.cos(a) * r + 3, Math.random() < .6 ? 0xff7a3c : 0xffc08a, 1, .5, .05, -.35, 2.4); }
    for (let i = 0; i < BITS; i++) { const b = bit[i]; if (b.l > 0) { const e = dt * Math.max(.08, flow); b.l -= e; b.v.y -= b.g * e; b.p.addScaledVector(b.v, e); } const q = b.l > 0 ? b.s * Math.min(1, b.l / b.m * 2) * clamp(b.p.distanceTo(cam.position) - 1.4) : 0; M4.compose(b.p, QI, V3(q, q, q)); bits.setMatrixAt(i, M4); } bits.instanceMatrix.needsUpdate = true;
    eyesHot = Math.max(eyesHot - dt * 1.6, slow * .9); eyes.forEach((e, i) => e.scale.setScalar((i % 2 ? 9 : 22) * (1 + eyesHot * .5 + Math.sin(clock * 2) * .08)));

    // ---- the camera
    const i = Math.min(LAST - 1, Math.floor(s)), q = s - i, e = calm ? (q < .5 ? 0 : 1) : mix(q, ease((q - .16) / .68), .8), tall = W / H < .8, A = tall ? { ...SHOTS[i], ...TALL[i] } : SHOTS[i], B = tall ? { ...SHOTS[i + 1], ...TALL[i + 1] } : SHOTS[i + 1], n = k => mix(A[k], B[k], e), narrow = clamp((1.5 - W / H) / .8);
    const ang = (n('a') + (A.spin ? A.spin * q * (1 - e) : 0) - (B.spin ? B.spin * .35 * (1 - q) * e : 0)) * RAD, r = n('r') * (1 + narrow * .32); low = mix(low, soft(dist + .5), 1 - Math.exp(-dt * 6));
    const y = n('y') - mix(A.dip || 0, B.dip || 0, e) * low * (1 - Math.min(1, slow)), sh = calm ? 0 : clamp(speed / 9) * .035;
    cam.position.set(Math.sin(ang) * r + Math.sin(clock * 7.1) * sh, y + Math.sin(clock * 9.3) * sh, dist + Math.cos(ang) * r - (i > 0 ? 1 : 1)); look.set(mix(A.t[0], B.t[0], e), mix(A.t[1], B.t[1], e), dist + mix(A.t[2], B.t[2], e)); cam.lookAt(look);
    cam.fov = n('f') + clamp(speed - 6.4, 0, 4) * 1.4 + narrow * 9; const dx = tall ? 0 : mix(A.side, B.side, e) * (W < 1100 ? .15 : .19), dy = mix(tall ? .2 : 0, i == LAST - 1 ? -.12 : tall ? .2 : 0, e); cam.setViewOffset(W, H, dx * W, dy * H, W, H); cam.updateProjectionMatrix();
    const dz = (look.z - cam.position.z) / cam.position.distanceTo(look); scene.fog.color.copy(BACK).lerp(FRONT, ease((dz + .6) / 1.6)); sky.position.copy(cam.position); far.position.set(0, 0, cam.position.z); 
  };
  const p2 = a => a > .75;
  const hud = () => { if ($('acc')) { $('acc').textContent = Math.round(hits / shots * 100) + '%'; $('shots0').textContent = hits + ' / ' + shots; } $('left').textContent = left; };
  const frame = now => { requestAnimationFrame(frame); const real = now - last, dt = Math.min(.1, real / 1000); last = now; const to = want(); s = calm ? to : mix(s, to, 1 - Math.exp(-dt * 7)); if (Math.abs(s - to) < 1e-4) s = to; words(); if (scrollY > top0 + span + H || document.hidden) return; for (let t = dt; t > 0; t -= .034) step(Math.min(t, .034)); hud(); gl.render(scene, cam);
    // Fewer pixels on a slow computer, so that it stays smooth.
    if (real < 400) { spent += real; if (++drawn == 45) { if (spent / drawn > 24 && quality > .45) { quality *= .78; size(); } spent = drawn = 0; } } };
  self.film = { to(v, n = 120) { scrollTo({ top: top0 + v / LAST * span, behavior: 'instant' }); s = v; for (let i = 0; i < n; i++) step(.033); words(); hud(); gl.render(scene, cam); return [dist % L, low, gl.info.render.triangles, gl.info.render.calls]; } };
  requestAnimationFrame(frame); document.body.classList.add('live');
};
const DEFAULT = [[0, 0], [1.05, -2.5], [-1.05, -4], [.9, -5.7], [-.7, -7.3]], OFF_X = DEFAULT.map(p => p[0]), OFF_Z = DEFAULT.map(p => p[1]);
if (self.THREE) try { start(); } catch (e) { console.warn('No 3D here', e); }
}
