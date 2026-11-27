import { mkdir, writeFile } from "node:fs/promises";

// Las quince piezas comparten la misma cuadrícula y paleta de la marca.
const ink = "#080f20";
const blue = "#086bfa";
const white = "#ffffff";
const ghost = `<path fill="${ink}" d="M22 5h18v3h6v3h3v4h3v5h3v19h3v4h3v6h-4v3h-6v3h-7v3h-8v-4h-5v3h-7v-3h-3v4h-7v-3H9v-2H5v-5h4v-4h1V20h3v-5h3v-4h3V8h3z"/><path fill="${white}" d="M23 9h16v3h5v3h3v4h3v21h3v4h4v3h-4v2h-4v3h-5v2h-5v-4h-5v3h-4v-2h-5v3h-3v-4h-4v4h-4v-3h-4v-2H9v-2h4v-5h1V21h3v-5h3v-4h3z"/><path fill="${ink}" d="M20 26v-3h3v-2h5v2h3v3h-3v-1h-2v-1h-2v1h-1v1zm17 0v-3h3v-2h5v2h3v3h-3v-1h-2v-1h-2v1h-1v1z"/>`;
const a = `<path fill="${ink}" d="M23 4h18v4h5v8h4v8h4v8h4v8h5v15H47V44H17v11H1V40h5v-8h4v-8h4v-8h4V8h5z"/><path fill="${white}" d="M27 19h10v5h3v5h3v7H21v-7h3v-5h3z"/><path fill="${blue}" d="M39 37h8v8h-8zm8 8h8v8h-8z"/>`;
const ghostInA = `<path fill="${ink}" d="M23 4h18v4h5v8h4v8h4v8h4v8h5v15H47V43H17v12H1V40h5v-8h4v-8h4v-8h4V8h5z"/><path fill="${white}" d="M26 20h12v3h4v4h3v20h3v7h-6v-3h-4v3h-5v-3h-4v3h-5v-3h-4v3h-5v-7h3V27h3v-4h4z"/><path fill="${ink}" d="M24 34v-3h3v-2h3v2h2v3h-2v-1h-3v1zm11 0v-3h3v-2h3v2h2v3h-2v-1h-3v1z"/><path fill="${blue}" d="M50 1h6v6h-6zm6 6h6v6h-6z"/>`;
const spark = `<path fill="${blue}" d="M51 2h4v4h4v4h-4v4h-4v-4h-4V6h4z"/>`;
const orbit = `<path fill="${blue}" d="M55 24h5v3h3v5h-3v4h-5v4h-6v4h-8v3H28v2H15v-2H8v-3H4v-5h4v3h5v2h13v-2h12v-3h8v-4h6v-4h3z"/>`;
const blueLaptop = `<path fill="${ink}" d="M31 30h32l-6 23H24z"/><path fill="${blue}" d="M35 34h23l-4 15H29z"/><path fill="${white}" d="M42 37h5v3h2v3h2v3h-4v-2h-5v2h-4v-3h2v-3h2zm1 3v2h3v-2z"/>`;
const darkLaptop = `<path fill="${ink}" d="M31 30h32l-6 23H24z"/><path fill="${white}" d="M42 37h5v3h2v3h2v3h-4v-2h-5v2h-4v-3h2v-3h2zm1 3v2h3v-2z"/>`;
const headphones = `<path fill="${ink}" d="M15 21v-6h3v-4h4V8h18v3h4v4h3v6h4v17h-7V22h-2v-7h-4v-3H24v3h-4v7h-2v16h-7V21z"/><path fill="${blue}" d="M8 22h8v14H8zm40 0h8v14h-8z"/>`;
const shades = `<path fill="${ink}" d="M13 23h38v4h-3v8h-9v-3h-3v-4h-8v4h-3v3h-9v-8h-3z"/><path fill="${blue}" d="M18 27h7v3h-2v2h-3v-2h-2zm21 0h7v3h-2v2h-3v-2h-2z"/>`;
const cape = `<path fill="${ink}" d="M48 33h7v-3h5v-3h10v3h5v5h-5v4h-4v4h-4v4h-8v-4h-5z"/><path fill="${blue}" d="M51 35h5v-2h5v-2h8v2h3v2h-5v4h-4v4h-7v-3h-5z"/>`;
const terminal = `<path fill="${blue}" d="M45 3h17v3h3v17h-3v3h-8l-5 5v-5h-4l-3-3V6z"/><path fill="${white}" d="M48 8h3v3h3v3h-3v3h-3v-3h3v-1h-3zm7 9h7v3h-7z"/>`;

const glyphs = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
};
const word = (x, y, size) => [..."ARCHITY"].flatMap((letter, index) =>
  glyphs[letter].flatMap((row, rowIndex) => [...row].map((cell, colIndex) =>
    cell === "1" ? `<rect x="${x + (index * 6 + colIndex) * size}" y="${y + rowIndex * size}" width="${size}" height="${size}"/>` : ""
  ))
).join("");

const variants = [
  { file: "arch-ghost", label: "Fantasmita dentro de la A", icon: ghostInA },
  { file: "coder-blue", label: "Fantasmita con portátil azul", icon: ghost + blueLaptop + spark },
  { file: "wordmark", label: "Logotipo horizontal", icon: a, horizontal: true },
  { file: "headphones", label: "Fantasmita con audífonos", icon: ghost + headphones },
  { file: "orbit-ghost", label: "Fantasmita en órbita", icon: ghost + orbit + spark },
  { file: "app-icon", label: "Icono de aplicación", icon: `<path fill="${ink}" d="M9 2h46v3h4v4h3v46h-3v4h-4v3H9v-3H5v-4H2V9h3V5h4z"/><g transform="translate(8 10) scale(.75)">${ghost}</g><path fill="${blue}" d="M49 9h6v6h-6zm6 6h6v6h-6z"/>` },
  { file: "orbit-a", label: "A con órbita", icon: a + orbit + spark },
  { file: "coder-dark", label: "Fantasmita con portátil oscuro", icon: ghost + darkLaptop + spark },
  { file: "arch-companion", label: "A con fantasmita", icon: `<g transform="translate(24 2) scale(.75)">${ghost}</g><g transform="translate(0 8) scale(.88)">${a}</g>` },
  { file: "sunglasses", label: "Fantasmita con gafas", icon: ghost + shades + spark },
  { file: "pixel-wordmark", label: "Logotipo pixelado", icon: a, horizontal: true, blueBlock: true },
  { file: "cape", label: "Fantasmita con capa", icon: ghost + cape + spark },
  { file: "badge", label: "Emblema del fantasmita", icon: `<path fill="${ink}" d="M13 1h38v3h5v4h4v5h3v38h-3v5h-4v4h-5v3H13v-3H8v-4H4v-5H1V13h3V8h4V4h5z"/><path fill="${white}" d="M14 5h36v3h5v5h3v38h-3v4h-5v3H14v-3H9v-4H6V13h3V9h5z"/><g transform="translate(8 7) scale(.75)">${ghostInA}</g>` },
  { file: "terminal", label: "Fantasmita programador", icon: ghost + terminal },
  { file: "signature", label: "Firma horizontal Archity", icon: a, horizontal: true, divider: true },
];

await mkdir("public/mascot", { recursive: true });
for (const variant of variants) {
  const icon = variant.horizontal
    ? `<g transform="translate(3 23) scale(.82)">${variant.icon}${variant.blueBlock ? `<path fill="${blue}" d="M20 47h9v9h-9z"/>` : ""}</g>${variant.divider ? `<path fill="${blue}" d="M61 23h3v54h-3z"/>` : ""}<g fill="${ink}">${word(variant.divider ? 70 : 60, 40, 2.05)}</g>`
    : `<g transform="translate(37 4) scale(1.35)">${variant.icon}</g><g fill="${ink}">${word(24, 102, 2.8)}</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 132" role="img" aria-label="${variant.label}" shape-rendering="crispEdges">${icon}</svg>\n`;
  await writeFile(`public/mascot/${variant.file}.svg`, svg);
}
