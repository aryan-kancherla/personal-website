// All artwork is original and drawn here, one rectangle at a time, in the six site colors.
const INK = '#2B2350', DUSK = '#5B4B8A', MOSS = '#4E8B57';
const LEAF = '#E6F0D2', LANTERN = '#F5B83D', BERRY = '#C8405A';
// Extra colors, used only for the character.
const SKIN = '#C68550', BROWN = '#754A2C', CREAM = '#F5E3B8', TAN = '#C9A56C';

// Returns a rectangle painter whose origin is at (ox, oy).
const painter = (ctx, ox = 0, oy = 0) => (x, y, w, h, color) => {
  ctx.fillStyle = color;
  ctx.fillRect(ox + x, oy + y, w, h);
};

// Each icon fits a 24 x 24 grid.
const icons = {
  gpu(r) {
    r(1, 3, 2, 18, INK); // bracket
    r(3, 5, 20, 13, INK);
    r(4, 6, 18, 11, MOSS);
    r(4, 6, 18, 1, LEAF);
    for (const x of [5, 14]) { // fans
      r(x + 1, 8, 5, 7, INK);
      r(x, 9, 7, 5, INK);
      r(x + 3, 9, 1, 5, LEAF);
      r(x + 1, 11, 5, 1, LEAF);
      r(x + 3, 11, 1, 1, BERRY);
    }
    r(6, 18, 12, 3, INK); // connector
    for (let x = 7; x < 17; x += 2) r(x, 18, 1, 2, LANTERN);
  },
  crate(r) {
    [[3, 6, BERRY], [9, 2, MOSS], [15, 4, LEAF]].forEach(([x, y, c]) => { // data columns
      r(x, y, 6, 12, INK);
      r(x + 1, y + 1, 4, 11, c);
      for (let row = y + 3; row < 11; row += 3) r(x + 1, row, 4, 1, INK);
    });
    r(1, 11, 22, 12, INK);
    r(2, 12, 20, 10, LANTERN);
    r(2, 15, 20, 1, INK);
    r(2, 18, 20, 1, INK);
    r(5, 12, 1, 10, INK);
    r(18, 12, 1, 10, INK);
    r(3, 13, 1, 1, INK);
    r(20, 13, 1, 1, INK);
  },
  book(r) {
    r(3, 1, 18, 22, INK);
    r(4, 2, 16, 17, BERRY);
    r(4, 2, 2, 17, DUSK); // spine
    r(5, 19, 15, 3, LEAF); // pages
    r(5, 20, 15, 1, INK);
    r(12, 5, 2, 11, LANTERN); // spark
    r(8, 9, 10, 2, LANTERN);
    r(11, 7, 4, 6, LANTERN);
    r(12, 9, 2, 2, LEAF);
    r(18, 9, 4, 3, LANTERN); // clasp
  },
};

function drawBooks(r, x, y, books) {
  for (const [width, height, color] of books) {
    r(x, y - height, width, height, color);
    r(x, y - height + 3, width, 1, INK);
    x += width + 1;
  }
}

// ---------- The room ----------

const ROOM_W = 352, ROOM_H = 136;
const WALK = { left: 12, right: 340, top: 102, bottom: 132 }; // where the character's feet can go

// box: clickable area [x, y, w, h]. spot: where the character stands to use it.
const things = [
  { id: 'contact', panel: 'contact', box: [50, 50, 26, 48], spot: 63, text: 'A telephone. Want to get in touch?' },
  { id: 'experience', panel: 'experience', box: [80, 12, 48, 44], spot: 104, text: 'A quest board. Three internships are pinned to it.' },
  { id: 'nexus-ai', panel: 'projects', box: [133, 46, 26, 52], spot: 146, text: 'A spellbook. This project is Nexus AI.' },
  { id: 'hardware-hub', panel: 'projects', box: [166, 32, 76, 66], spot: 205, text: 'A graphics card. This project is Hardware Hub.' },
  { id: 'parquet-engine', panel: 'projects', box: [248, 72, 26, 26], spot: 261, text: 'A crate of data. This project is a MariaDB storage engine.' },
  { id: 'education', panel: 'education', box: [280, 18, 28, 26], spot: 294, text: 'A framed degree, still in progress.' },
  { id: 'skills', panel: 'skills', box: [313, 10, 34, 88], spot: 330, text: 'A bookshelf full of skills.' },
];

function glow(r, cx, cy, radius) { // dithered so it stays inside the palette
  for (let y = Math.max(0, cy - radius); y < Math.min(84, cy + radius); y++) {
    for (let x = cx - radius * 2; x < cx + radius * 2; x++) {
      const d = Math.hypot((x - cx) / 1.3, y - cy);
      if ((d < radius * .72 && (x + y) % 2 === 0) || (d < radius && x % 2 === 0 && y % 2 === 0)) r(x, y, 1, 1, LANTERN);
    }
  }
}

function drawRoom(ctx) {
  const r = painter(ctx);
  r(0, 0, ROOM_W, 84, DUSK);
  glow(r, 192, 50, 32);
  glow(r, 261, 32, 20);

  // Floor
  r(0, 82, ROOM_W, 54, INK);
  for (let y = 92, row = 0; y < ROOM_H; y += 11, row++) {
    r(0, y, ROOM_W, 1, DUSK);
    for (let x = row % 2 ? 20 : 48; x < ROOM_W; x += 56) r(x, y, 1, 11, DUSK);
  }
  r(150, 106, 112, 22, LEAF); // rug
  r(151, 107, 110, 20, MOSS);
  for (let x = 155; x < 256; x += 8) { r(x, 109, 4, 2, LEAF); r(x, 123, 4, 2, LEAF); }

  // Window
  r(8, 9, 36, 38, INK);
  r(9, 10, 34, 36, LEAF);
  r(11, 12, 30, 32, INK);
  r(30, 16, 6, 8, LANTERN);
  r(29, 17, 8, 6, LANTERN);
  [[14, 15], [20, 21], [15, 34], [33, 35], [38, 14], [23, 14], [21, 39]].forEach(([x, y]) => r(x, y, 1, 1, LEAF));
  r(25, 12, 2, 32, LEAF);
  r(11, 27, 30, 2, LEAF);
  r(6, 46, 40, 4, INK);
  r(7, 47, 38, 2, LEAF);

  // Telephone on a side table
  r(50, 68, 26, 5, INK);
  r(51, 69, 24, 3, LANTERN);
  for (const x of [53, 69]) { r(x, 73, 4, 25, INK); r(x + 1, 73, 2, 24, LANTERN); }
  r(54, 57, 18, 11, INK);
  r(55, 60, 16, 7, BERRY);
  r(52, 52, 22, 6, INK);
  r(53, 53, 20, 2, BERRY);
  r(53, 55, 5, 2, BERRY);
  r(68, 55, 5, 2, BERRY);
  r(60, 60, 6, 6, LEAF);
  r(62, 62, 2, 2, INK);

  // Quest board
  r(80, 12, 48, 44, INK);
  r(81, 13, 46, 42, LANTERN);
  r(84, 16, 40, 36, INK);
  [[87, 19, LEAF], [106, 18, LEAF], [97, 35, LEAF]].forEach(([x, y, c]) => {
    r(x, y, 15, 15, c);
    r(x + 7, y, 2, 2, BERRY);
    r(x + 3, y + 5, 9, 1, INK);
    r(x + 3, y + 8, 9, 1, INK);
    r(x + 3, y + 11, 5, 1, INK);
  });

  // Spellbook on a stand
  r(133, 70, 26, 5, INK);
  r(134, 71, 24, 3, LEAF);
  r(143, 75, 6, 18, INK);
  r(144, 75, 4, 18, LEAF);
  r(137, 93, 18, 5, INK);
  r(138, 94, 16, 3, LEAF);
  icons.book(painter(ctx, 134, 47));

  // Desk, monitor, mug and graphics card
  r(166, 66, 76, 7, INK);
  r(167, 67, 74, 4, LANTERN);
  for (const x of [169, 233]) { r(x, 72, 6, 26, INK); r(x + 1, 72, 4, 25, LANTERN); }
  r(174, 34, 37, 26, INK);
  r(176, 36, 33, 21, LEAF);
  r(189, 60, 7, 4, INK);
  r(184, 64, 17, 2, INK);
  [[179, 39, 9, BERRY], [190, 39, 12, DUSK], [182, 43, 14, MOSS], [182, 47, 8, DUSK], [192, 47, 11, MOSS], [179, 51, 6, BERRY]]
    .forEach(([x, y, w, c]) => r(x, y, w, 2, c));
  r(168, 59, 6, 7, INK);
  r(169, 60, 4, 5, BERRY);
  icons.gpu(painter(ctx, 215, 45));

  // Wall lamp and crate
  r(255, 24, 12, 9, INK);
  r(256, 25, 10, 7, LEAF);
  r(260, 33, 2, 5, INK);
  icons.crate(painter(ctx, 249, 75));

  // Framed degree
  r(280, 18, 28, 26, INK);
  r(281, 19, 26, 24, BERRY);
  r(284, 22, 20, 18, LEAF);
  r(287, 25, 14, 1, INK);
  r(287, 28, 14, 1, INK);
  r(287, 31, 8, 1, INK);
  r(297, 32, 4, 4, LANTERN);
  r(297, 36, 1, 2, BERRY);
  r(300, 36, 1, 2, BERRY);

  // Bookshelf
  r(313, 10, 34, 88, INK);
  r(314, 11, 32, 86, BERRY);
  for (const y of [13, 41, 69]) r(316, y, 28, 25, INK);
  drawBooks(r, 317, 38, [[4, 20, LEAF], [5, 16, MOSS], [3, 21, LANTERN], [4, 18, BERRY], [5, 15, LEAF]]);
  drawBooks(r, 317, 66, [[4, 17, MOSS], [3, 14, LEAF], [5, 21, LANTERN], [4, 16, DUSK], [3, 18, MOSS]]);
  drawBooks(r, 317, 94, [[5, 18, LEAF], [4, 15, BERRY], [4, 20, MOSS], [3, 16, LANTERN], [4, 13, DUSK]]);
}

// The plant gains a leaf for each object found and flowers at the end.
function drawPlant(r, found) {
  r(18, 82, 16, 16, INK);
  r(19, 83, 14, 14, BERRY);
  r(19, 86, 14, 1, INK);
  const height = 6 + found * 3;
  r(25, 82 - height, 2, height, MOSS);
  for (let i = 0; i < found; i++) {
    const y = 77 - i * 3;
    if (i % 2) r(27, y, 6, 3, MOSS); else r(19, y, 6, 3, MOSS);
  }
  if (found === things.length) {
    const y = 82 - height;
    r(22, y - 5, 8, 8, INK);
    r(24, y - 6, 4, 10, LANTERN);
    r(21, y - 3, 10, 4, LANTERN);
    r(24, y - 3, 4, 4, BERRY);
  }
}

// ---------- The character ----------

const sprite = document.createElement('canvas');
sprite.width = 18;
sprite.height = 28;
const spriteCtx = sprite.getContext('2d');
const outline = sprite.cloneNode();
const outlineCtx = outline.getContext('2d');

function drawCharacter(ctx, x, y, facing, step) {
  spriteCtx.clearRect(0, 0, 18, 28);
  const r = painter(spriteCtx, 2, 2);
  const lift = [[0, 0], [2, 0], [0, 0], [0, 2]][step];
  // Loose cream pajama pants in two-pixel checks
  [[2, 3, lift[0]], [7, 7, lift[1]]].forEach(([x, shoe, up]) => {
    r(shoe, 22 - up, 4, 2, DUSK);
    for (let px = x; px < x + 5; px++) {
      for (let py = 0; py < 6 - up; py++) {
        r(px, 17 + py, 1, 1, ((px >> 1) + (py >> 1)) % 2 ? TAN : CREAM);
      }
    }
  });
  r(6, 19, 2, 5, INK);

  // Brown hoodie
  r(2, 10, 10, 8, BROWN);
  r(1, 11, 2, 5, BROWN);
  r(11, 11, 2, 5, BROWN);
  r(1, 16, 2, 2, SKIN);
  r(11, 16, 2, 2, SKIN);

  // Head, then curls piled on top with a bumpy edge
  r(3, 4, 8, 6, SKIN);
  r(2, 0, 10, 4, INK);
  for (const x of [3, 6, 9]) r(x, -1, 2, 1, INK);
  for (const x of [1, 12]) r(x, 1, 1, 2, INK);
  for (const [x, y] of [[4, 0], [7, 1], [10, 1], [3, 2], [5, 2], [9, 3]]) r(x, y, 1, 1, DUSK);

  // The sides taper from dark hair to brown to skin
  if (facing === 'down') {
    for (const x of [2, 11]) {
      r(x, 4, 1, 1, INK);
      r(x, 5, 1, 1, BROWN);
      r(x, 6, 1, 2, SKIN); // ear
    }
    for (const x of [3, 5, 8, 10]) r(x, 4, 1, 1, INK); // curls over the forehead
    r(5, 6, 1, 2, INK);
    r(8, 6, 1, 2, INK);
    r(6, 8, 2, 1, LEAF); // smile
    r(5, 11, 1, 3, LEAF); // drawstrings
    r(8, 11, 1, 3, LEAF);
    r(4, 15, 6, 1, INK); // pocket
  } else if (facing === 'up') {
    r(2, 4, 10, 1, INK);
    r(3, 5, 8, 1, INK);
    r(3, 6, 8, 1, BROWN);
    for (const x of [4, 6, 8]) r(x, 7, 1, 1, BROWN);
    for (const x of [2, 11]) r(x, 6, 1, 2, SKIN); // ears
    r(4, 11, 6, 2, INK); // hood
  } else {
    // Drawn facing right, and mirrored for left
    const side = (x, y, w, h, color) => r(facing === 'right' ? x : 14 - x - w, y, w, h, color);
    side(11, 4, 1, 5, SKIN);
    side(12, 6, 1, 2, SKIN); // nose
    side(2, 4, 5, 1, INK);
    side(3, 5, 4, 1, INK);
    side(3, 6, 3, 1, BROWN);
    side(3, 7, 1, 1, BROWN);
    side(5, 7, 1, 1, BROWN);
    side(6, 6, 1, 2, BROWN); // ear
    for (const x of [8, 10]) side(x, 4, 1, 1, INK);
    side(9, 6, 1, 2, INK);
  }
  outlineCtx.globalCompositeOperation = 'source-over';
  outlineCtx.clearRect(0, 0, 18, 28);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) outlineCtx.drawImage(sprite, dx, dy);
  outlineCtx.globalCompositeOperation = 'source-in';
  outlineCtx.fillStyle = LEAF;
  outlineCtx.fillRect(0, 0, 18, 28);
  outlineCtx.drawImage(outline, 0, 0);
  ctx.drawImage(outline, x - 9, y - 26);
  ctx.drawImage(sprite, x - 9, y - 26);
}

// ---------- Play ----------

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const ctx = stage.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const room = document.createElement('canvas');
room.width = ROOM_W;
room.height = ROOM_H;
drawRoom(room.getContext('2d'));

const hero = { x: 125, y: 120, facing: 'down', walked: 0, moving: false };
const explored = new Set();
const held = new Set();
let goal = null; // { x, y, thing } after a click
let hovered = null;
let shown; // the thing the text box describes
let camera = 0;
let scale = 2;

function resize() {
  const style = getComputedStyle(document.body);
  const width = document.documentElement.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - 16;
  scale = Math.max(2, Math.min(4, Math.floor(Math.min(width / ROOM_W, (innerHeight - 270) / ROOM_H))));
  stage.width = Math.min(ROOM_W, Math.floor(width / scale));
  stage.height = ROOM_H;
  stage.style.width = stage.width * scale + 'px';
  stage.style.height = ROOM_H * scale + 'px';
}

const nearby = () => things
  .filter((t) => Math.abs(t.spot - hero.x) < 17)
  .sort((a, b) => Math.abs(a.spot - hero.x) - Math.abs(b.spot - hero.x))[0] || null;

function updateTalk() {
  const near = nearby();
  const thing = hovered || near;
  if (thing === shown) return;
  shown = thing;
  $('talk-text').textContent = thing ? thing.text
    : explored.size === things.length ? 'You found everything, and the plant is in full bloom. Thanks for visiting!'
    : matchMedia('(pointer: coarse)').matches ? 'Tap an object to open it, or tap the floor to walk around the room.'
    : 'Click an object, or walk with the arrow keys and press Enter.';
  $('talk-open').hidden = !thing;
}

function explore(id) {
  if (things.some((t) => t.id === id)) explored.add(id);
  $('progress').textContent = 'Objects found: ' + explored.size + ' of ' + things.length;
  shown = undefined;
}

const KEYS = {
  ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down',
  a: 'left', d: 'right', w: 'up', s: 'down',
};

function move(dt) {
  let dx = held.has('right') - held.has('left');
  let dy = held.has('down') - held.has('up');
  const distance = 110 * dt;
  if (dx || dy) goal = null;
  else if (goal) {
    const gx = goal.x - hero.x, gy = goal.y - hero.y, left = Math.hypot(gx, gy);
    if (left <= distance || reduced.matches) {
      const { thing } = goal;
      Object.assign(hero, { x: goal.x, y: goal.y, moving: false });
      goal = null;
      hero.facing = 'down';
      if (thing) openThing(thing);
      return;
    }
    dx = gx / left;
    dy = gy / left;
  }
  hero.moving = Boolean(dx || dy);
  if (!hero.moving) {
    hero.facing = 'down'; // always face the visitor when standing still
    return;
  }
  const length = Math.hypot(dx, dy);
  hero.x = Math.min(WALK.right, Math.max(WALK.left, hero.x + dx / length * distance));
  hero.y = Math.min(WALK.bottom, Math.max(WALK.top, hero.y + dy / length * distance));
  hero.walked += distance;
  hero.facing = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
}

function draw(time) {
  camera = Math.round(Math.min(ROOM_W - stage.width, Math.max(0, hero.x - stage.width / 2)));
  ctx.drawImage(room, -camera, 0);
  const r = painter(ctx, -camera);
  drawPlant(r, explored.size);
  if (reduced.matches || time % 1400 < 700) r(187, 50, 2, 4, INK); // monitor cursor

  // Arrows point at objects that have not been found yet
  const bob = reduced.matches ? 0 : Math.floor(time / 300) % 2;
  for (const t of things) {
    if (explored.has(t.id) && t !== shown) continue;
    const x = t.box[0] + t.box[2] / 2, y = Math.max(1, t.box[1] - 10) + bob;
    r(x - 5, y - 1, 10, 4, INK);
    r(x - 3, y + 3, 6, 2, INK);
    r(x - 1, y + 5, 2, 2, INK);
    r(x - 4, y, 8, 2, t === shown ? LEAF : LANTERN);
    r(x - 2, y + 2, 4, 2, t === shown ? LEAF : LANTERN);
  }
  drawCharacter(ctx, Math.round(hero.x) - camera, Math.round(hero.y), hero.facing, hero.moving ? Math.floor(hero.walked / 7) % 4 : 0);
}

let last = 0;
function frame(time) {
  const dt = Math.min(.05, (time - last) / 1000);
  last = time;
  if (!$('window').open) {
    move(dt);
    updateTalk();
    draw(time);
  }
  requestAnimationFrame(frame);
}

function pointAt(event) {
  const box = stage.getBoundingClientRect();
  const x = (event.clientX - box.left) / scale + camera;
  const y = (event.clientY - box.top) / scale;
  const thing = things.find(({ box: [bx, by, w, h] }) => x >= bx - 3 && x < bx + w + 3 && y >= by - 10 && y < by + h + 3);
  return { x, y, thing: thing || null };
}

function walkTo(thing) {
  goal = { x: thing.spot, y: WALK.top, thing };
}

stage.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return;
  hovered = pointAt(event).thing;
  stage.style.cursor = hovered ? 'pointer' : '';
});
stage.addEventListener('pointerleave', () => { hovered = null; });
stage.addEventListener('click', (event) => {
  const { x, y, thing } = pointAt(event);
  if (thing) walkTo(thing);
  else goal = {
    x: Math.min(WALK.right, Math.max(WALK.left, x)),
    y: Math.min(WALK.bottom, Math.max(WALK.top, y)),
  };
});
$('talk-open').addEventListener('click', () => shown && openThing(shown));

addEventListener('keydown', (event) => {
  if ($('window').open || event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (KEYS[key]) {
    held.add(KEYS[key]);
    event.preventDefault();
  } else if (key === 'Enter' && document.activeElement === document.body && nearby()) {
    event.preventDefault();
    openThing(nearby());
  }
});
addEventListener('keyup', (event) => {
  held.delete(KEYS[event.key.length === 1 ? event.key.toLowerCase() : event.key]);
});
addEventListener('blur', () => held.clear());
addEventListener('resize', resize);

// ---------- Windows ----------

const win = $('window');

function openThing(thing) {
  openPanel(thing.panel, thing.panel === 'projects' ? thing.id : undefined);
}

function openPanel(id, itemId) {
  const panel = $(id);
  held.clear();
  goal = null;
  win.append(panel);
  win.setAttribute('aria-labelledby', id + '-title');
  const items = [...panel.querySelectorAll('.item')];
  if (items.length) openItem(items.find((i) => i.getAttribute('aria-controls') === itemId) || items[0]);
  explore(id);
  win.showModal();
  win.scrollTop = 0;
  if (itemId && innerWidth < 760) { // cards are stacked on phones, so go to the chosen one
    win.scrollTop = $(itemId).previousElementSibling.getBoundingClientRect().top - win.getBoundingClientRect().top - 90;
  }
}

win.addEventListener('close', () => $('sections').append(win.querySelector('.panel')));
$('window-close').addEventListener('click', () => win.close());
win.addEventListener('click', (event) => { // a click outside the window closes it
  if (event.target !== win) return;
  const b = win.getBoundingClientRect();
  if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) win.close();
});

document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  openPanel(link.hash.slice(1));
}));

// One card is open at a time within a panel.
function openItem(selected, panel = selected.closest('.panel')) {
  for (const item of panel.querySelectorAll('.item')) {
    const isOpen = item === selected;
    item.setAttribute('aria-expanded', isOpen);
    $(item.getAttribute('aria-controls')).hidden = !isOpen;
  }
  if (selected) explore(selected.getAttribute('aria-controls'));
}

document.querySelectorAll('.item').forEach((item) => item.addEventListener('click', () => {
  const before = item.getBoundingClientRect().top;
  openItem(item.getAttribute('aria-expanded') === 'true' ? null : item, item.closest('.panel'));
  // Keep the tapped card in place when details above it close.
  win.scrollTop += item.getBoundingClientRect().top - before;
}));

document.querySelectorAll('[data-icon]').forEach((canvas) => {
  icons[canvas.dataset.icon](painter(canvas.getContext('2d')));
});

explore();
resize();
requestAnimationFrame(frame);
