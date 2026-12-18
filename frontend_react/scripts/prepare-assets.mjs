import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const publicImages = path.join(root, 'public', 'images');
const gestaoDir = path.join(publicImages, 'gestao');

await fs.mkdir(gestaoDir, { recursive: true });

async function downloadBuffer(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function reportImage(filePath) {
  const stat = await fs.stat(filePath);
  const meta = await sharp(filePath).metadata();
  console.log(`${path.relative(root, filePath)} => ${meta.width}x${meta.height}, ${stat.size} bytes (${(stat.size / 1024).toFixed(1)} KB)`);
  return { width: meta.width, height: meta.height, size: stat.size };
}

// 1. Optimize profile.png -> public/images/profile.webp & profile.jpg
const profileSrc = path.join(root, 'src', 'assets', 'profile.png');
const profileWebp = path.join(publicImages, 'profile.webp');
const profileJpg = path.join(publicImages, 'profile.jpg');

await sharp(profileSrc)
  .resize({ width: 640, withoutEnlargement: true })
  .webp({ quality: 82 })
  .toFile(profileWebp);

await sharp(profileSrc)
  .resize({ width: 640, withoutEnlargement: true })
  .flatten({ background: '#f1f5f9' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(profileJpg);

await reportImage(profileWebp);
const profileJpgInfo = await reportImage(profileJpg);

// 2. Download verified real screenshots from McSeeMo corporate site
const downloads = [
  {
    url: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/images/tour/pt/step1-menu.webp',
    out: path.join(gestaoDir, 'menu-pt.webp'),
    optimize: false,
  },
  {
    url: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/images/tour/pt/step3-pos.webp',
    out: path.join(gestaoDir, 'pdv-pt.webp'),
    optimize: false,
  },
  {
    url: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/images/tour/pt/step4-kitchen.webp',
    out: path.join(gestaoDir, 'kds-pt.webp'),
    optimize: false,
  },
  {
    url: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/images/tour/pt/step5-dashboard.webp',
    out: path.join(gestaoDir, 'dashboard-pt.webp'),
    optimize: false,
  },
  {
    url: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/images/og-gestao.jpg',
    out: path.join(gestaoDir, 'mcseemo-corp.webp'),
    optimize: true,
  },
  {
    url: 'https://mcseemo-web.maximo-j-gonzalez-c.workers.dev/images/mcseemo-logo.jpg',
    out: path.join(publicImages, 'mcseemo-logo.webp'),
    optimize: true,
  },
];

for (const item of downloads) {
  const buf = await downloadBuffer(item.url);
  if (item.optimize) {
    await sharp(buf).webp({ quality: 82 }).toFile(item.out);
  } else {
    await fs.writeFile(item.out, buf);
  }
  await reportImage(item.out);
}

// 3. Generate og-portfolio.jpg (1200x630)
const portraitSize = 360;
const roundedMask = Buffer.from(
  `<svg width="${portraitSize}" height="${portraitSize}" viewBox="0 0 ${portraitSize} ${portraitSize}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${portraitSize}" height="${portraitSize}" rx="32" ry="32" fill="#fff"/>
  </svg>`,
);

const portraitBuf = await sharp(profileSrc)
  .resize(portraitSize, portraitSize, { fit: 'cover', position: 'top' })
  .flatten({ background: '#1e293b' })
  .composite([{ input: roundedMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

const ogSvg = Buffer.from(
  `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <circle cx="1050" cy="110" r="220" fill="#1d4ed8" opacity="0.18"/>
    <circle cx="180" cy="560" r="180" fill="#15803d" opacity="0.12"/>
    <rect x="72" y="72" width="170" height="38" rx="19" fill="#1d4ed8"/>
    <text x="157" y="97" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#ffffff">CABO FRIO, RJ</text>
    <text x="72" y="195" font-family="Segoe UI, Arial, sans-serif" font-size="60" font-weight="800" fill="#f8fafc">Máximo González</text>
    <text x="72" y="255" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="600" fill="#93c5fd">Fundador da McSeeMo · Desenvolvedor Full-Stack</text>
    <text x="72" y="335" font-family="Segoe UI, Arial, sans-serif" font-size="25" fill="#cbd5e1">Sistemas sob medida e agentes de IA</text>
    <text x="72" y="372" font-family="Segoe UI, Arial, sans-serif" font-size="25" fill="#cbd5e1">para comércios venderem e operarem melhor.</text>
    <rect x="72" y="450" width="330" height="54" rx="10" fill="#15803d"/>
    <text x="237" y="485" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="21" font-weight="700" fill="#ffffff">McSeeMo Gestão · Demo online</text>
    <text x="72" y="562" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#94a3b8">maximogonzalez.netlify.app</text>
  </svg>`,
);

const ogOut = path.join(publicImages, 'og-portfolio.jpg');
await sharp(ogSvg)
  .composite([{ input: portraitBuf, left: 760, top: 135 }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(ogOut);

await reportImage(ogOut);
console.log(`profileJpg dims: ${profileJpgInfo.width}x${profileJpgInfo.height}`);
