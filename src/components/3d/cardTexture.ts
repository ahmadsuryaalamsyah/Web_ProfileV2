// Professional, Clean, Framer-inspired ID Badge Texture Generator
// Designed for Ahmad Surya Alam Syah's 3D Interactive Lanyard
// Optimized for performance (800x1200 @ 2:3 ratio, zero distortion, exact photo aspect matching)

export function createCardTexture(
  profileImgSrc: string,
  onLoaded?: () => void
): { frontTexture: HTMLCanvasElement; backTexture: HTMLCanvasElement } {
  const width = 800;
  const height = 1200;

  // --- FRONT CANVAS ---
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = width;
  frontCanvas.height = height;
  const ctx = frontCanvas.getContext('2d')!;

  const renderFront = (img?: HTMLImageElement) => {
    // 1. Base Card Background - Premium matte off-white
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Subtle micro-grid pattern for realistic physical plastic card texture
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Outer subtle card rim
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
    ctx.strokeRect(2, 2, width - 4, height - 4);

    // 2. Top Lanyard Slot Cutout (Pill slot with metallic ring)
    const slotW = 120;
    const slotH = 22;
    const slotX = (width - slotW) / 2;
    const slotY = 38;

    // Slot grommet outline
    ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    ctx.beginPath();
    ctx.roundRect(slotX - 3, slotY - 3, slotW + 6, slotH + 6, 14);
    ctx.fill();

    // Slot dark hole
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.roundRect(slotX, slotY, slotW, slotH, 11);
    ctx.fill();

    // 3. Header Branding
    ctx.fillStyle = '#64748B';
    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('UNIVERSITAS BRAWIJAYA', 50, 96);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#7C3AED';
    ctx.font = '700 16px "Space Grotesk", sans-serif';
    ctx.fillText('PASS // 2026', width - 50, 96);

    // Separator line with iridescent gradient accent
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(50, 110);
    ctx.lineTo(width - 50, 110);
    ctx.stroke();

    const holoGrad = ctx.createLinearGradient(50, 115, width - 50, 115);
    holoGrad.addColorStop(0, '#C4B5FD');
    holoGrad.addColorStop(0.35, '#93C5FD');
    holoGrad.addColorStop(0.7, '#FBCFE8');
    holoGrad.addColorStop(1, '#A7F3D0');
    ctx.fillStyle = holoGrad;
    ctx.fillRect(50, 114, width - 100, 3);

    // 4. PHOTO SECTION
    // Exact aspect ratio match for profile23.png (452 x 552 -> ratio 0.8188)
    const photoW = 480;
    const photoH = 586; // 480 / 0.8188 = 586.2 px -> 0% distortion!
    const photoX = (width - photoW) / 2;
    const photoY = 135;

    // Photo container backdrop & shadow
    ctx.fillStyle = '#F8FAFC';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.06)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.beginPath();
    ctx.roundRect(photoX, photoY, photoW, photoH, 20);
    ctx.fill();
    ctx.shadowColor = 'transparent'; // reset

    // Draw real portrait photo
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(photoX, photoY, photoW, photoH, 20);
      ctx.clip();

      const nw = img.naturalWidth;
      const nh = img.naturalHeight;
      const imgAspect = nw / nh;
      const targetAspect = photoW / photoH;

      let sx = 0;
      let sy = 0;
      let sWidth = nw;
      let sHeight = nh;

      if (imgAspect > targetAspect) {
        sWidth = nh * targetAspect;
        sx = (nw - sWidth) / 2;
      } else {
        sHeight = nw / targetAspect;
        sy = (nh - sHeight) / 2;
      }

      ctx.drawImage(img, sx, sy, sWidth, sHeight, photoX, photoY, photoW, photoH);
      ctx.restore();
    }

    // Photo outer frame border
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.roundRect(photoX, photoY, photoW, photoH, 20);
    ctx.stroke();

    // 5. NAME & TITLE
    ctx.textAlign = 'center';

    // Full Name
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 36px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('AHMAD SURYA ALAM SYAH', width / 2, 762);

    // Primary Professional Role
    ctx.fillStyle = '#6D28D9';
    ctx.font = '700 22px "Space Grotesk", sans-serif';
    ctx.fillText('IT Staff & Web Developer', width / 2, 796);

    // Pill Badge
    const pillW = 440;
    const pillH = 34;
    const pillX = (width - pillW) / 2;
    const pillY = 816;
    ctx.fillStyle = '#F5F3FF';
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 17);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#DDD6FE';
    ctx.stroke();

    ctx.fillStyle = '#7C3AED';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Universitas Brawijaya • Cum Laude (GPA 3.90)', width / 2, 838);

    // 6. DETAIL ROWS CARD
    const boxY = 870;
    const boxH = 180;
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.roundRect(50, boxY, width - 100, boxH, 16);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#E2E8F0';
    ctx.stroke();

    const rows = [
      { label: 'CURRENT ROLE', value: 'Front End Developer Intern at PT Xlsmart' },
      { label: 'TECH FOCUS', value: 'Next.js • React • Laravel • M365 • IT Support' },
      { label: 'LOCATION', value: 'Desa Semampir Cerme, Gresik, Jawa Timur' },
    ];

    let rowY = boxY + 38;
    rows.forEach((r, idx) => {
      // Label
      ctx.textAlign = 'left';
      ctx.fillStyle = '#64748B';
      ctx.font = '700 13px "Space Grotesk", sans-serif';
      ctx.fillText(r.label, 74, rowY);

      // Value
      ctx.textAlign = 'right';
      ctx.fillStyle = idx === 0 ? '#1E1B4B' : '#0F172A';
      ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(r.value, width - 74, rowY);

      if (idx < rows.length - 1) {
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(74, rowY + 16);
        ctx.lineTo(width - 74, rowY + 16);
        ctx.stroke();
      }

      rowY += 52;
    });

    // 7. FOOTER BARCODE & VERIFICATION
    const footerY = 1075;

    // Authentic Barcode lines
    ctx.fillStyle = '#0F172A';
    let bX = 50;
    const bars = [
      3, 5, 2, 7, 4, 8, 3, 5, 7, 2, 6, 3, 9, 4, 3, 7, 5, 2, 8, 3, 5, 4, 10,
      2, 4, 6, 3, 8, 4, 5, 2, 7, 5, 3, 8, 4, 6, 2, 9, 3, 5, 7, 3, 5, 2, 8,
    ];
    for (let i = 0; i < bars.length && bX < width - 220; i++) {
      ctx.fillRect(bX, footerY, bars[i], 52);
      bX += bars[i] + (i % 4 === 0 ? 6 : 3.5);
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B';
    ctx.font = '700 13px monospace';
    ctx.fillText('ID: ASAS-2026-UB-D3TI', 50, footerY + 72);

    // Verified Stamp on Right
    const stampW = 120;
    const stampH = 68;
    const stampX = width - 50 - stampW;
    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.roundRect(stampX, footerY - 5, stampW, stampH, 10);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 12px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VERIFIED PASS', stampX + stampW / 2, footerY + 24);

    ctx.fillStyle = '#A78BFA';
    ctx.font = '600 11px monospace';
    ctx.fillText('OFFICIAL ID', stampX + stampW / 2, footerY + 44);
  };

  // Initial render (shows structure while image loads)
  renderFront();

  // Load real portrait image
  const img = new Image();
  img.src = profileImgSrc;
  img.onload = () => {
    renderFront(img);
    if (onLoaded) onLoaded();
  };

  // --- BACK CANVAS ---
  const backCanvas = document.createElement('canvas');
  backCanvas.width = width;
  backCanvas.height = height;
  const bctx = backCanvas.getContext('2d')!;

  const renderBack = () => {
    bctx.fillStyle = '#0F172A'; // Obsidian dark slate
    bctx.fillRect(0, 0, width, height);

    // Rim
    bctx.lineWidth = 3;
    bctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    bctx.strokeRect(2, 2, width - 4, height - 4);

    // Slot hole
    bctx.fillStyle = '#000000';
    bctx.beginPath();
    bctx.roundRect((width - 120) / 2, 38, 120, 22, 11);
    bctx.fill();

    // Header branding
    bctx.fillStyle = '#FFFFFF';
    bctx.font = '800 40px "Space Grotesk", sans-serif';
    bctx.textAlign = 'center';
    bctx.fillText('ALAM.DEV', width / 2, 170);

    bctx.fillStyle = '#A78BFA';
    bctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    bctx.fillText('IT STAFF & WEB DEVELOPER', width / 2, 205);

    // Separator
    bctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    bctx.lineWidth = 1.5;
    bctx.beginPath();
    bctx.moveTo(80, 245);
    bctx.lineTo(width - 80, 245);
    bctx.stroke();

    // Contact Information block
    const contactY = 300;
    bctx.fillStyle = '#94A3B8';
    bctx.font = '700 14px "Space Grotesk", sans-serif';
    bctx.fillText('CONTACT & VERIFICATION', width / 2, contactY);

    const items = [
      { k: 'Email', v: 'alamsyah200527@gmail.com' },
      { k: 'Phone / WA', v: '+62 851-5691-4705' },
      { k: 'LinkedIn', v: 'linkedin.com/in/ahmad-surya-alam-syah' },
      { k: 'Website', v: 'alamsyah-five.vercel.app' },
      { k: 'Location', v: 'Desa Semampir Cerme, Gresik, Jawa Timur' },
    ];

    let iy = contactY + 45;
    items.forEach((it) => {
      bctx.fillStyle = '#F8FAFC';
      bctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
      bctx.fillText(it.v, width / 2, iy);

      bctx.fillStyle = '#64748B';
      bctx.font = '600 13px "Space Grotesk", sans-serif';
      bctx.fillText(it.k, width / 2, iy + 22);

      iy += 68;
    });

    // Core Tech Stack Pill Grid
    const techStack = [
      'Next.js & React',
      'Laravel & PHP',
      'M365 & Active Directory',
      'SD-WAN & Network Support',
      'BNSP Database Certified',
      'Hardware & Attendance Systems',
    ];

    const ty = 710;
    bctx.fillStyle = '#1E293B';
    bctx.beginPath();
    bctx.roundRect(60, ty, width - 120, 220, 16);
    bctx.fill();
    bctx.lineWidth = 1;
    bctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    bctx.stroke();

    bctx.fillStyle = '#A78BFA';
    bctx.font = '700 14px "Space Grotesk", sans-serif';
    bctx.fillText('CORE COMPETENCIES', width / 2, ty + 36);

    let py = ty + 68;
    let px = 84;
    techStack.forEach((tech, i) => {
      bctx.fillStyle = '#334155';
      bctx.beginPath();
      bctx.roundRect(px, py, 305, 40, 10);
      bctx.fill();

      bctx.fillStyle = '#F8FAFC';
      bctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      bctx.fillText(tech, px + 152, py + 25);

      if (i % 2 === 0) {
        px = 411;
      } else {
        px = 84;
        py += 50;
      }
    });

    // Bottom Statement
    bctx.fillStyle = '#94A3B8';
    bctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    bctx.fillText('Universitas Brawijaya • Class of 2026', width / 2, 1070);

    bctx.fillStyle = '#475569';
    bctx.font = '600 13px "Space Grotesk", monospace';
    bctx.fillText('OFFICIAL DIGITAL IDENTITY BADGE', width / 2, 1105);
  };

  renderBack();

  return { frontTexture: frontCanvas, backTexture: backCanvas };
}

// Strap texture generator: Flat woven ribbon with clean typography
export function createStrapTexture(): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Graphite woven base
  ctx.fillStyle = '#18181B';
  ctx.fillRect(0, 0, 128, 1024);

  // Woven cloth weave pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 1024; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y + 4);
    ctx.stroke();
  }

  // Edge border threads in lavender
  ctx.fillStyle = '#8B5CF6';
  ctx.fillRect(0, 0, 6, 1024);
  ctx.fillRect(122, 0, 6, 1024);

  // Typography along ribbon
  ctx.save();
  ctx.translate(64, 512);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.font = '700 20px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  for (let offset = -800; offset <= 800; offset += 360) {
    ctx.fillText('AHMAD SURYA ALAM SYAH  —  IT STAFF & WEB DEVELOPER', offset, 7);
  }
  ctx.restore();

  return canvas;
}
