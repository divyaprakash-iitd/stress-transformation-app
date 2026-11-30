import React, { useRef, useEffect } from 'react';
import { PlaneStress, transform, principal } from '../../stress';
import { setupCanvas, arrow, label } from '../canvas';

interface StressElementProps extends PlaneStress {
  theta: number;  // degrees, counter-clockwise
  width: number;
  height: number;
}

const COLORS = { normalX: '#d62728', normalY: '#1f77b4', shear: '#2ca02c', axis: '#999' };

/*
 * The element is drawn in its own x'y' axes, rotated counter-clockwise by theta,
 * with the transformed stresses (sigma_x', sigma_y', tau_x'y') on its faces.
 * Arrow lengths are proportional to the stress, scaled by the largest stress the
 * element can carry at any angle, so they stay comparable as theta changes.
 */
const StressElement: React.FC<StressElementProps> = ({ sigmaX, sigmaY, tauXY, theta, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = setupCanvas(canvas, width, height);
    if (!ctx) return;

    const s = { sigmaX, sigmaY, tauXY };
    const t = transform(s, theta);
    const p = principal(s);
    const cx = width / 2, cy = height / 2;
    const half = Math.min(width, height) * 0.22;      // half the side of the square
    const room = Math.min(width, height) * 0.25;      // longest arrow
    const vmax = Math.max(Math.abs(p.sigma1), Math.abs(p.sigma2), p.radius, 1e-9);
    const k = room / vmax;

    /* fixed x and y axes */
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = COLORS.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(8, cy); ctx.lineTo(width - 8, cy);
    ctx.moveTo(cx, height - 8); ctx.lineTo(cx, 8);
    ctx.stroke();
    ctx.setLineDash([]);
    label(ctx, 'x', width - 10, cy - 10, COLORS.axis);
    label(ctx, 'y', cx + 10, 12, COLORS.axis);

    /* rotate into x'y' (counter-clockwise on screen, where canvas y points down) */
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-theta * Math.PI / 180);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
    ctx.fillRect(-half, -half, 2 * half, 2 * half);
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-half, -half, 2 * half, 2 * half);

    /* normal stress on a face with outward unit normal (nx, ny) in screen coordinates:
       tension points away from the face, compression points into it */
    const normal = (value: number, nx: number, ny: number, color: string) => {
      const L = Math.abs(value) * k;
      if (L < 1) return;
      const fx = nx * half, fy = ny * half;
      if (value > 0) arrow(ctx, fx + nx * 4, fy + ny * 4, fx + nx * (4 + L), fy + ny * (4 + L), color);
      else arrow(ctx, fx + nx * (4 + L), fy + ny * (4 + L), fx + nx * 4, fy + ny * 4, color);
    };
    normal(t.sigmaX, 1, 0, COLORS.normalX);
    normal(t.sigmaX, -1, 0, COLORS.normalX);
    normal(t.sigmaY, 0, -1, COLORS.normalY);  /* +y' face is the top one on screen */
    normal(t.sigmaY, 0, 1, COLORS.normalY);

    /* positive tau_x'y': +y' on the +x' face, -y' on the -x' face, +x' on the +y' face, -x' on the -y' face */
    const L = t.tauXY * k;
    if (Math.abs(L) >= 1) {
      const off = 7;
      arrow(ctx, half + off, L / 2, half + off, -L / 2, COLORS.shear);
      arrow(ctx, -half - off, -L / 2, -half - off, L / 2, COLORS.shear);
      arrow(ctx, -L / 2, -half - off, L / 2, -half - off, COLORS.shear);
      arrow(ctx, L / 2, half + off, -L / 2, half + off, COLORS.shear);
    }

    /* x' axis marker */
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(half * 0.7, 0);
    ctx.stroke();
    ctx.restore();

    const a = -theta * Math.PI / 180;
    label(ctx, "x'", cx + Math.cos(a) * half * 0.85, cy + Math.sin(a) * half * 0.85, '#555');

    /* angle arc from x to x' */
    if (Math.abs(theta % 360) > 0.5) {
      ctx.strokeStyle = '#555';
      ctx.beginPath();
      ctx.arc(cx, cy, half * 0.35, 0, a, theta > 0);
      ctx.stroke();
    }
    label(ctx, `θ = ${theta}°`, 10, height - 12, '#333', 'left');
  }, [sigmaX, sigmaY, tauXY, theta, width, height]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: `${width}px`, maxWidth: '100%', height: 'auto', aspectRatio: `${width} / ${height}`, border: '1px solid #ccc', borderRadius: 4 }}
      role="img"
      aria-label={`Stress element rotated by ${theta} degrees`}
    />
  );
};

export default StressElement;
