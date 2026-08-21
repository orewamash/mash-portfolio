const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const cards = [
  {
    file: 'Tagcompany1.png',
    bgColor: '#242C3E',
    accentColor: '#575D6B',
    textPrimary: '#FFFFFF',
    textSecondary: '#A0A8B8',
    company: 'MATRIX',
    role: 'Software DevOps',
    name: 'Madhesh Yuvaraj',
    id: 'DEV-2024-001',
  },
  {
    file: 'Tagcompany2.png',
    bgColor: '#FFD304',
    accentColor: '#FFDD3E',
    textPrimary: '#1A1A1A',
    textSecondary: '#4A4A2A',
    company: 'MAGEGUIDE',
    role: 'Fullstack DevOps',
    name: 'Madhesh Yuvaraj',
    id: 'DEV-2023-002',
  },
  {
    file: 'Tagcompany3.png',
    bgColor: '#000583',
    accentColor: '#3B3FA0',
    textPrimary: '#FFFFFF',
    textSecondary: '#8888CC',
    company: 'OXINUS',
    role: 'AI/ML DevOps',
    name: 'Madhesh Yuvaraj',
    id: 'DEV-2021-003',
  },
];

const SIZE = 2048;

function drawCard(config) {
  const canvas = createCanvas(SIZE, SIZE);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = config.bgColor;
  ctx.fillRect(0, 0, SIZE, SIZE);

  const padding = SIZE * 0.08;

  ctx.fillStyle = config.accentColor;
  ctx.fillRect(0, 0, SIZE * 0.03, SIZE);

  const cx = SIZE / 2;

  ctx.fillStyle = config.textSecondary;
  ctx.font = `${SIZE * 0.028}px Arial`;
  ctx.textAlign = 'left';
  ctx.fillText('ID CARD', padding, SIZE * 0.08);

  ctx.fillStyle = config.textPrimary;
  ctx.fillRect(padding, SIZE * 0.1, SIZE - padding * 2, SIZE * 0.002);

  ctx.fillStyle = config.textPrimary;
  ctx.font = `bold ${SIZE * 0.085}px Arial`;
  ctx.textAlign = 'center';
  ctx.fillText(config.company, cx, SIZE * 0.3);

  ctx.fillStyle = config.textSecondary;
  ctx.font = `${SIZE * 0.035}px Arial`;
  ctx.fillText(config.role, cx, SIZE * 0.38);

  ctx.fillStyle = config.textPrimary;
  ctx.fillRect(padding, SIZE * 0.43, SIZE - padding * 2, SIZE * 0.002);

  ctx.fillStyle = config.textSecondary;
  ctx.font = `${SIZE * 0.028}px Arial`;
  ctx.textAlign = 'left';
  ctx.fillText('NAME', padding, SIZE * 0.5);

  ctx.fillStyle = config.textPrimary;
  ctx.font = `bold ${SIZE * 0.052}px Arial`;
  ctx.fillText(config.name, padding, SIZE * 0.58);

  ctx.fillStyle = config.textSecondary;
  ctx.font = `${SIZE * 0.028}px Arial`;
  ctx.fillText('DEPARTMENT', padding, SIZE * 0.67);

  ctx.fillStyle = config.textPrimary;
  ctx.font = `${SIZE * 0.04}px Arial`;
  ctx.fillText(config.role, padding, SIZE * 0.74);

  ctx.fillStyle = config.textSecondary;
  ctx.font = `${SIZE * 0.028}px Arial`;
  ctx.fillText('EMPLOYEE ID', padding, SIZE * 0.83);

  ctx.fillStyle = config.textPrimary;
  ctx.font = `${SIZE * 0.04}px Arial`;
  ctx.fillText(config.id, padding, SIZE * 0.9);

  return canvas;
}

const outDir = path.join(__dirname, '..', 'public', 'model');

for (const card of cards) {
  const canvas = drawCard(card);
  const buffer = canvas.toBuffer('image/png');
  const outPath = path.join(outDir, card.file);
  fs.writeFileSync(outPath, buffer);
  console.log(`Generated: ${outPath} (${buffer.length} bytes)`);
}

console.log('All card textures generated!');
