import React, { useEffect, useRef } from 'react';

interface MeterParticle {
  /** Normalized blueprint coordinates centered at (0, 0, 0) in [-0.5..0.5] */
  bx: number;
  by: number;
  bz: number;
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  activeColor: string;
  glyph?: 'E' | 'P' | '•';
  zone: 'outline' | 'screen' | 'dial' | 'needle' | 'controls' | 'body' | 'post';
}

interface CursorMeterParticle {
  /** Local coordinates (in px) forming a mini Parquímetro around the cursor */
  lx: number;
  ly: number;
  lz: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  spring: number;
  friction: number;
  size: number;
  color: string;
  glyph?: 'E' | 'P' | '•';
}

/**
 * Builds the 3D point-cloud blueprint of the main Parking Meter (Parquímetro)
 * using only dots ('•'), 'E' (Estacionamiento), and 'P' (Parquímetro) — never '$'.
 */
function buildParkingMeterBlueprint(): Array<{
  nx: number;
  ny: number;
  nz: number;
  size: number;
  color: string;
  activeColor: string;
  glyph?: 'E' | 'P' | '•';
  zone: MeterParticle['zone'];
}> {
  const pts: Array<{
    nx: number;
    ny: number;
    nz: number;
    size: number;
    color: string;
    activeColor: string;
    glyph?: 'E' | 'P' | '•';
    zone: MeterParticle['zone'];
  }> = [];

  // 1. Interior grid of the Parking Meter Housing (arched dome + tapered body)
  const stepX = 0.025;
  const stepY = 0.025;
  for (let ny = 0.1; ny <= 0.78; ny += stepY) {
    for (let nx = 0.26; nx <= 0.74; nx += stepX) {
      let inside = false;
      const dxDome = nx - 0.5;
      const dyDome = ny - 0.34;
      const distDome = Math.sqrt(dxDome * dxDome + dyDome * dyDome);

      if (ny <= 0.34) {
        inside = distDome <= 0.22;
      } else if (ny <= 0.74) {
        const t = (ny - 0.34) / 0.4;
        const halfW = 0.22 * (1 - t * 0.22);
        inside = Math.abs(nx - 0.5) <= halfW;
      } else {
        inside = Math.abs(nx - 0.5) <= 0.14;
      }

      if (!inside) continue;

      const inScreen =
        ny >= 0.16 &&
        ny <= 0.43 &&
        Math.abs(nx - 0.5) <= 0.175 &&
        (ny > 0.32 || Math.sqrt((nx - 0.5) ** 2 + (ny - 0.32) ** 2) <= 0.175);

      // Subtle 3D curvature on Z axis based on horizontal distance from center
      const nz = Math.cos(((nx - 0.5) / 0.24) * (Math.PI * 0.5)) * 0.08;

      if (inScreen) {
        if (Math.round(nx * 100) % 2 === 0 && Math.round(ny * 100) % 2 === 0) {
          pts.push({
            nx,
            ny,
            nz: nz * 0.5,
            size: 1.7,
            color: '#1e293b',
            activeColor: '#38bdf8',
            zone: 'screen',
          });
        }
      } else {
        const isEdge =
          (ny <= 0.34 && Math.abs(distDome - 0.22) < 0.022) ||
          (ny > 0.34 &&
            ny <= 0.74 &&
            Math.abs(Math.abs(nx - 0.5) - 0.22 * (1 - ((ny - 0.34) / 0.4) * 0.22)) < 0.022) ||
          Math.abs(ny - 0.74) < 0.015;

        const hash = Math.round(nx * 100 + ny * 130);
        let glyph: 'E' | 'P' | '•' | undefined;
        if (!isEdge && hash % 28 === 0) {
          glyph = 'E';
        } else if (!isEdge && hash % 28 === 14) {
          glyph = 'P';
        }

        pts.push({
          nx,
          ny,
          nz,
          size: isEdge ? 3.2 : glyph ? 7.5 : 2.3,
          color: isEdge ? '#e2e8f0' : glyph ? '#64748b' : '#475569',
          activeColor: isEdge ? '#F43F0C' : '#38bdf8',
          glyph,
          zone: isEdge ? 'outline' : 'body',
        });
      }
    }
  }

  // 2. Crisp Outer Dome Contour Ring
  for (let i = 0; i <= 40; i++) {
    const angle = Math.PI + (i / 40) * Math.PI;
    const nx = 0.5 + Math.cos(angle) * 0.225;
    const ny = 0.34 + Math.sin(angle) * 0.225;
    pts.push({
      nx,
      ny,
      nz: 0.04,
      size: 3.4,
      color: '#f8fafc',
      activeColor: '#F43F0C',
      zone: 'outline',
    });
  }

  // 3. Semicircular Meter Gauge Arc inside the Screen (Green -> Amber -> Orange)
  const arcSteps = 26;
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const angle = Math.PI * 1.08 + t * (Math.PI * 0.84);
    const r = 0.135;
    const nx = 0.5 + Math.cos(angle) * r;
    const ny = 0.36 + Math.sin(angle) * r;
    const arcColor = t < 0.6 ? '#10b981' : t < 0.85 ? '#f59e0b' : '#F43F0C';
    pts.push({
      nx,
      ny,
      nz: 0.09,
      size: 3.3,
      color: arcColor,
      activeColor: '#ffffff',
      zone: 'dial',
    });
  }

  // 4. Meter Needle Dots
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    const angle = -Math.PI * 0.32;
    const nx = 0.5 + Math.cos(angle) * (t * 0.115);
    const ny = 0.36 + Math.sin(angle) * (t * 0.115);
    pts.push({
      nx,
      ny,
      nz: 0.11,
      size: i === 0 ? 4.5 : 3.1,
      color: '#F43F0C',
      activeColor: '#fbbf24',
      zone: 'needle',
    });
  }

  // 5. Iconic "E" (Estacionamiento) & "P" (Parquímetro) Badges inside the Face
  pts.push({
    nx: 0.42,
    ny: 0.33,
    nz: 0.12,
    size: 12,
    color: '#38bdf8',
    activeColor: '#F43F0C',
    glyph: 'E',
    zone: 'controls',
  });

  pts.push({
    nx: 0.58,
    ny: 0.33,
    nz: 0.12,
    size: 11,
    color: '#10b981',
    activeColor: '#ffffff',
    glyph: 'P',
    zone: 'controls',
  });

  // Digital LED bar under screen
  for (let i = 0; i < 9; i++) {
    pts.push({
      nx: 0.39 + i * 0.0275,
      ny: 0.475,
      nz: 0.1,
      size: 2.8,
      color: i < 6 ? '#10b981' : '#334155',
      activeColor: '#10b981',
      zone: 'controls',
    });
  }

  // Slot on right side of face (using 'E' instead of '$')
  for (let i = 0; i < 5; i++) {
    pts.push({
      nx: 0.59,
      ny: 0.54 + i * 0.022,
      nz: 0.1,
      size: i === 0 ? 9 : 3.2,
      color: '#fbbf24',
      activeColor: '#ffffff',
      glyph: i === 0 ? 'E' : undefined,
      zone: 'controls',
    });
  }

  // 3 Operating Buttons (Green, Yellow, Orange)
  const buttonColors = ['#10b981', '#fbbf24', '#F43F0C'];
  buttonColors.forEach((col, idx) => {
    const bx = 0.4 + idx * 0.055;
    const by = 0.58;
    pts.push({
      nx: bx,
      ny: by,
      nz: 0.11,
      size: 5.2,
      color: col,
      activeColor: '#ffffff',
      zone: 'controls',
    });
  });

  // Lower window box
  for (let nx = 0.41; nx <= 0.59; nx += 0.03) {
    pts.push({
      nx,
      ny: 0.67,
      nz: 0.09,
      size: 2.7,
      color: '#94a3b8',
      activeColor: '#38bdf8',
      zone: 'controls',
    });
  }

  // 6. Vertical Post / Pole supporting the Parking Meter
  for (let ny = 0.78; ny <= 0.95; ny += 0.024) {
    for (let nx = 0.455; nx <= 0.545; nx += 0.022) {
      const isPostEdge = Math.abs(nx - 0.5) > 0.03;
      pts.push({
        nx,
        ny,
        nz: 0.04,
        size: isPostEdge ? 2.8 : 2.1,
        color: isPostEdge ? '#94a3b8' : '#475569',
        activeColor: '#F43F0C',
        zone: 'post',
      });
    }
  }

  return pts;
}

/**
 * Builds the 3D point-cloud for the Cursor-Following Mini-Parquímetro
 * that assembles and spins in 3D around the mouse pointer when in animation zones.
 */
function buildCursorSpinningMeterBlueprint(scalePx = 56): Array<{
  lx: number;
  ly: number;
  lz: number;
  size: number;
  color: string;
  glyph?: 'E' | 'P' | '•';
}> {
  const pts: Array<{
    lx: number;
    ly: number;
    lz: number;
    size: number;
    color: string;
    glyph?: 'E' | 'P' | '•';
  }> = [];

  // 1. Arched dome of the mini parking meter (15 points)
  for (let i = 0; i <= 14; i++) {
    const angle = Math.PI + (i / 14) * Math.PI;
    const lx = Math.cos(angle) * 0.44 * scalePx;
    const ly = (-0.18 + Math.sin(angle) * 0.44) * scalePx;
    const lz = Math.sin((i / 14) * Math.PI) * 0.18 * scalePx;
    pts.push({
      lx,
      ly,
      lz,
      size: 3.2,
      color: '#f8fafc',
    });
  }

  // 2. Tapered sides of the meter housing (left & right)
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    const halfW = (0.44 - t * 0.1) * scalePx;
    const ly = (-0.18 + t * 0.56) * scalePx;
    const lz = (1 - t * 0.5) * 0.14 * scalePx;
    pts.push({ lx: -halfW, ly, lz, size: 3, color: '#e2e8f0' });
    pts.push({ lx: halfW, ly, lz: -lz, size: 3, color: '#e2e8f0' });
  }

  // 3. Base of the housing
  for (let i = -3; i <= 3; i++) {
    pts.push({
      lx: (i / 3) * 0.34 * scalePx,
      ly: 0.38 * scalePx,
      lz: 0,
      size: 2.8,
      color: '#cbd5e1',
    });
  }

  // 4. Semicircular dial arc inside the mini meter (Green -> Amber -> Orange)
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const angle = Math.PI * 1.1 + t * (Math.PI * 0.8);
    const lx = Math.cos(angle) * 0.28 * scalePx;
    const ly = (-0.15 + Math.sin(angle) * 0.28) * scalePx;
    const color = t < 0.55 ? '#10b981' : t < 0.8 ? '#fbbf24' : '#F43F0C';
    pts.push({
      lx,
      ly,
      lz: 0.22 * scalePx,
      size: 3.1,
      color,
    });
  }

  // 5. Dial needle (3 points)
  for (let i = 0; i <= 3; i++) {
    const t = i / 3;
    const angle = -Math.PI * 0.3;
    pts.push({
      lx: Math.cos(angle) * (t * 0.22) * scalePx,
      ly: (-0.15 + Math.sin(angle) * (t * 0.22)) * scalePx,
      lz: 0.25 * scalePx,
      size: i === 0 ? 3.8 : 2.8,
      color: '#F43F0C',
    });
  }

  // 6. Central 'E' (Estacionamiento) and 'P' (Parquímetro) icons on front & back of the 3D spinning head
  pts.push({
    lx: -0.14 * scalePx,
    ly: 0.04 * scalePx,
    lz: 0.26 * scalePx,
    size: 11,
    color: '#38bdf8',
    glyph: 'E',
  });
  pts.push({
    lx: 0.14 * scalePx,
    ly: 0.04 * scalePx,
    lz: -0.26 * scalePx,
    size: 11,
    color: '#10b981',
    glyph: 'P',
  });

  // 7. Three operating buttons (Green, Amber, Orange)
  pts.push({
    lx: -0.16 * scalePx,
    ly: 0.22 * scalePx,
    lz: 0.2 * scalePx,
    size: 4.2,
    color: '#10b981',
  });
  pts.push({
    lx: 0,
    ly: 0.22 * scalePx,
    lz: 0.2 * scalePx,
    size: 4.2,
    color: '#fbbf24',
  });
  pts.push({
    lx: 0.16 * scalePx,
    ly: 0.22 * scalePx,
    lz: 0.2 * scalePx,
    size: 4.2,
    color: '#F43F0C',
  });

  // 8. Vertical Pole / Post at the bottom
  for (let i = 1; i <= 5; i++) {
    const ly = (0.38 + i * 0.095) * scalePx;
    pts.push({ lx: -0.07 * scalePx, ly, lz: 0, size: 2.5, color: '#94a3b8' });
    pts.push({ lx: 0.07 * scalePx, ly, lz: 0, size: 2.5, color: '#94a3b8' });
  }

  return pts;
}

interface InteractiveMeterCanvasProps {
  mode?: 'hero-overlay' | 'card-sculpture';
}

export const InteractiveMeterCanvas: React.FC<InteractiveMeterCanvasProps> = ({
  mode = 'card-sculpture',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const mouse = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false,
    };

    const blueprint = mode === 'card-sculpture' ? buildParkingMeterBlueprint() : [];
    let meterParticles: MeterParticle[] = [];

    // Cursor-following particles that form a 3D spinning Parquímetro around the pointer
    const cursorBlueprint = buildCursorSpinningMeterBlueprint(
      mode === 'hero-overlay' ? 58 : 48
    );
    const cursorMeterParticles: CursorMeterParticle[] = cursorBlueprint.map(
      (bp, idx) => ({
        lx: bp.lx,
        ly: bp.ly,
        lz: bp.lz,
        x: 300 + bp.lx,
        y: 220 + bp.ly,
        vx: 0,
        vy: 0,
        // Staggered spring so particles trail gracefully when moving and snap into the spinning parquímetro
        spring: 0.085 + (idx % 7) * 0.012,
        friction: 0.78 + (idx % 3) * 0.02,
        size: bp.size,
        color: bp.color,
        glyph: bp.glyph,
      })
    );

    const initParticles = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (mode === 'card-sculpture') {
        const scale = Math.min(width, height * 0.96);
        const offsetX = (width - scale) / 2;
        const offsetY = (height - scale) / 2;

        meterParticles = blueprint.map((bp) => {
          const hx = offsetX + bp.nx * scale;
          const hy = offsetY + bp.ny * scale;
          return {
            bx: (bp.nx - 0.5) * scale,
            by: (bp.ny - 0.5) * scale,
            bz: bp.nz * scale,
            hx,
            hy,
            x: hx + (Math.random() - 0.5) * 24,
            y: hy + (Math.random() - 0.5) * 24,
            vx: 0,
            vy: 0,
            size: bp.size,
            color: bp.color,
            activeColor: bp.activeColor,
            glyph: bp.glyph,
            zone: bp.zone,
          };
        });
      }
    };

    initParticles();
    window.addEventListener('resize', initParticles);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        mouse.targetX = e.clientX - rect.left;
        mouse.targetY = e.clientY - rect.top;
        if (!mouse.active) {
          mouse.x = mouse.targetX;
          mouse.y = mouse.targetY;
          // Initialize cursor particles near entry point so they smoothly assemble
          for (let i = 0; i < cursorMeterParticles.length; i++) {
            const cp = cursorMeterParticles[i];
            cp.x = mouse.x + cp.lx * 1.4;
            cp.y = mouse.y + cp.ly * 1.4;
          }
        }
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let time = 0;
    const render = () => {
      time += 0.032;
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.28;
        mouse.y += (mouse.targetY - mouse.y) * 0.28;
      }

      // 1. Render main Parquímetro Sculpture in 'card-sculpture' mode
      if (mode === 'card-sculpture') {
        const grad = ctx.createRadialGradient(
          mouse.active ? mouse.x : width * 0.5,
          mouse.active ? mouse.y : height * 0.42,
          10,
          width * 0.5,
          height * 0.48,
          Math.max(width, height) * 0.65
        );
        grad.addColorStop(
          0,
          mouse.active ? 'rgba(244, 63, 12, 0.22)' : 'rgba(56, 189, 248, 0.14)'
        );
        grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.06)');
        grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Main sculpture rotates smoothly in 3D around Y-axis when mouse is inside the zone
        const mainRotY = mouse.active
          ? Math.sin(time * 0.9) * 0.42 + ((mouse.x - width * 0.5) / width) * 0.55
          : Math.sin(time * 0.45) * 0.18;
        const cosM = Math.cos(mainRotY);
        const sinM = Math.sin(mainRotY);
        const centerX = width * 0.5;
        const centerY = height * 0.5;

        const interactionRadius = 88;

        for (let i = 0; i < meterParticles.length; i++) {
          const p = meterParticles[i];

          // 3D Y-axis rotation around the center of the parking meter
          const rotX = p.bx * cosM - p.bz * sinM;
          const rotZ = p.bx * sinM + p.bz * cosM;
          const persp = 1 / (1 - rotZ / 900);

          let targetHx = centerX + rotX * persp;
          let targetHy = centerY + p.by * persp;

          if (p.zone === 'needle') {
            targetHx += Math.sin(time * 1.8) * 2.2;
            targetHy += Math.cos(time * 1.8) * 1.5;
          }

          let proximity = 0;
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < interactionRadius && dist > 0.01) {
              proximity = 1 - dist / interactionRadius;
              const force = proximity * proximity * 5.2;
              const nx = dx / dist;
              const ny = dy / dist;
              p.vx += nx * force + -ny * force * 0.35;
              p.vy += ny * force + nx * force * 0.35;
            }
          }

          p.vx += (targetHx - p.x) * 0.11;
          p.vy += (targetHy - p.y) * 0.11;
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;

          const drawColor = proximity > 0.18 ? p.activeColor : p.color;
          const drawSize = p.size * (1 + proximity * 0.75);

          if (p.glyph && p.glyph !== '•') {
            ctx.save();
            ctx.font = `800 ${Math.round(drawSize)}px "Outfit", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = drawColor;
            ctx.fillText(p.glyph, p.x, p.y);
            ctx.restore();
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, drawSize, 0, Math.PI * 2);
            ctx.fillStyle = drawColor;
            ctx.fill();
          }
        }
      }

      // 2. Render the Cursor-Chasing 3D Spinning Parquímetro when mouse is inside the animation zone
      if (mouse.active) {
        const spinAngle = time * 1.75; // Continuous 3D Y-axis rotation
        const cosA = Math.cos(spinAngle);
        const sinA = Math.sin(spinAngle);

        for (let i = 0; i < cursorMeterParticles.length; i++) {
          const cp = cursorMeterParticles[i];

          // Rotate each local point (lx, ly, lz) around the vertical Y-axis of the mini Parquímetro
          const rx = cp.lx * cosA - cp.lz * sinA;
          const rz = cp.lx * sinA + cp.lz * cosA;
          const depthScale = 1 / (1 - rz / 240);

          const desiredX = mouse.x + rx * depthScale;
          const desiredY = mouse.y + cp.ly * depthScale;

          cp.vx += (desiredX - cp.x) * cp.spring;
          cp.vy += (desiredY - cp.y) * cp.spring;
          cp.vx *= cp.friction;
          cp.vy *= cp.friction;
          cp.x += cp.vx;
          cp.y += cp.vy;

          // Subtle luminous threads connecting the contour of the spinning mini-parquímetro
          if (i > 0 && i <= 14) {
            const prev = cursorMeterParticles[i - 1];
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(cp.x, cp.y);
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }

          const depthAlpha = Math.min(1, Math.max(0.35, 0.75 + (rz / 40) * 0.25));

          if (cp.glyph && cp.glyph !== '•') {
            ctx.save();
            ctx.font = `800 ${Math.round(cp.size * depthScale)}px "Outfit", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = cp.color;
            ctx.globalAlpha = depthAlpha;
            ctx.fillText(cp.glyph, cp.x, cp.y);
            ctx.restore();
          } else {
            ctx.save();
            ctx.beginPath();
            ctx.arc(cp.x, cp.y, cp.size * 0.78 * depthScale, 0, Math.PI * 2);
            ctx.fillStyle = cp.color;
            ctx.globalAlpha = depthAlpha;
            ctx.fill();
            ctx.restore();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', initParticles);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full block select-none"
      aria-label="Animación interactiva de estacionómetro de puntos e iconos E y P"
    />
  );
};
