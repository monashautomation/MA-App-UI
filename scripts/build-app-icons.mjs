#!/usr/bin/env node
// Builds the app icon SVGs in brand/app-icons/svg/ from brand/app-icons/glyphs.json.
// Geometry follows the MA lettermark: square blocks on a grid, soft 3-unit corners,
// a rounded 160x160 tile. See brand/app-icons/README.md.
//   node scripts/build-app-icons.mjs            dark tiles (default, for Authentik)
//   node scripts/build-app-icons.mjs --check    fail if the committed SVGs are stale
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "brand/app-icons");
const { icons } = JSON.parse(readFileSync(join(dir, "glyphs.json"), "utf8"));

// Brand guidebook colours. Tile names match the design project.
const TILES = {
  dark: { bg: "#231F20", main: "#F5F5F7", accent: "#1393FF" }, // Onyx, Platinum, Automation Blue
  light: { bg: "#F5F5F7", main: "#231F20", accent: "#1393FF" },
  blue: { bg: "#1393FF", main: "#FFFFFF", accent: "#231F20" },
};
const SIZE = 160; // same viewBox as the lettermark
const CORNER = 3; // block corner radius
const TILE_RADIUS = 36; // ≈22.5 %, app-icon squircle
const MAX_CELL = 14.5; // glyph block size
const MAX_GLYPH = 116; // glyph never wider than this (≈72 % of the tile)

const n = (v) => Number(v.toFixed(2));
const xml = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

// Traces the outline of every '#'/'+' region as one path with rounded corners.
function outline(rows, ch, ox, oy, s, r) {
  const filled = (x, y) => y >= 0 && y < rows.length && x >= 0 && x < rows[y].length && rows[y][x] === ch;
  const edges = new Map();
  const key = (x, y) => `${x},${y}`;
  const add = (a, b) => {
    const k = key(...a);
    if (!edges.has(k)) edges.set(k, []);
    edges.get(k).push(b);
  };
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (c !== ch) return;
      if (!filled(x, y - 1)) add([x, y], [x + 1, y]);
      if (!filled(x + 1, y)) add([x + 1, y], [x + 1, y + 1]);
      if (!filled(x, y + 1)) add([x + 1, y + 1], [x, y + 1]);
      if (!filled(x - 1, y)) add([x, y + 1], [x, y]);
    });
  });
  let d = "";
  while (edges.size) {
    const start = edges.keys().next().value.split(",").map(Number);
    const pts = [start];
    let cur = start;
    let prevDir = null;
    for (;;) {
      const list = edges.get(key(...cur));
      if (!list) break;
      let nxt = list[0];
      if (list.length > 1 && prevDir) {
        // Blocks touching only at a corner: turn right so the loops stay separate.
        nxt = list.find((p) => prevDir[0] * (p[1] - cur[1]) - prevDir[1] * (p[0] - cur[0]) > 0) ?? list[0];
      }
      list.splice(list.indexOf(nxt), 1);
      if (!list.length) edges.delete(key(...cur));
      prevDir = [nxt[0] - cur[0], nxt[1] - cur[1]];
      if (nxt[0] === start[0] && nxt[1] === start[1]) break;
      pts.push(nxt);
      cur = nxt;
    }
    const corners = pts.filter((p, i) => {
      const a = pts[(i - 1 + pts.length) % pts.length];
      const b = pts[(i + 1) % pts.length];
      return !((a[0] === p[0] && p[0] === b[0]) || (a[1] === p[1] && p[1] === b[1]));
    });
    corners.forEach((p, i) => {
      const a = corners[(i - 1 + corners.length) % corners.length];
      const b = corners[(i + 1) % corners.length];
      const din = [Math.sign(p[0] - a[0]), Math.sign(p[1] - a[1])];
      const dout = [Math.sign(b[0] - p[0]), Math.sign(b[1] - p[1])];
      const px = ox + p[0] * s;
      const py = oy + p[1] * s;
      const sweep = din[0] * dout[1] - din[1] * dout[0] > 0 ? 1 : 0;
      d += `${i === 0 ? "M" : "L"}${n(px - din[0] * r)} ${n(py - din[1] * r)}`;
      d += `A${r} ${r} 0 0 ${sweep} ${n(px + dout[0] * r)} ${n(py + dout[1] * r)}`;
    });
    d += "Z";
  }
  return d;
}

function svg(icon, tile) {
  const g = icon.grid;
  const w = Math.max(...g.map((row) => row.length));
  const h = g.length;
  const cell = Math.min(MAX_CELL, MAX_GLYPH / w);
  const ox = (SIZE - w * cell) / 2;
  const oy = (SIZE - h * cell) / 2;
  const main = outline(g, "#", ox, oy, cell, CORNER);
  const accent = outline(g, "+", ox, oy, cell, CORNER);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}" role="img" aria-label="${xml(icon.name)}">` +
    `<rect width="${SIZE}" height="${SIZE}" rx="${TILE_RADIUS}" fill="${tile.bg}"/>` +
    `<path d="${main}" fill="${tile.main}"/>` +
    (accent ? `<path d="${accent}" fill="${tile.accent}"/>` : "") +
    "</svg>\n"
  );
}

const check = process.argv.includes("--check");
const stale = [];
for (const [name, tile] of Object.entries(TILES)) {
  const out = join(dir, "svg", name === "dark" ? "" : name);
  mkdirSync(out, { recursive: true });
  for (const icon of icons) {
    const file = join(out, `ma-${icon.id}.svg`);
    const body = svg(icon, tile);
    if (check) {
      if (!existsSync(file) || readFileSync(file, "utf8") !== body) stale.push(file);
    } else writeFileSync(file, body);
  }
}
if (stale.length) {
  console.error(`App icons are stale; run pnpm icons:build:\n${stale.join("\n")}`);
  process.exit(1);
}
console.log(check ? "app icons: ok" : `Built ${icons.length} icons × ${Object.keys(TILES).length} tiles.`);
