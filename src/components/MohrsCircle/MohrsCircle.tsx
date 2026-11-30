import React, { useRef, useEffect } from 'react';
import { PlaneStress, transform, principal, mohrPoint } from '../../stress';
import { setupCanvas, label } from '../canvas';

interface MohrsCircleProps extends PlaneStress {
  theta: number;  // degrees, counter-clockwise
  width: number;
  height: number;
}

/*
 * Mohr's circle with sigma to the right and shear plotted positive downwards, so the
 * x' point turns counter-clockwise by 2*theta as the element turns by theta.
 * Hollow point X: the x face (theta = 0). Red point X': the x' face. Y': the y' face.
 */
const MohrsCircle: React.FC<MohrsCircleProps> = ({ sigmaX, sigmaY, tauXY, theta, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = setupCanvas(canvas, width, height);
    if (!ctx) return;

    const s = { sigmaX, sigmaY, tauXY };
    const t = transform(s, theta);
    const p = principal(s);

    /* world window: the whole circle and the origin, with equal scales on both axes */
    const xmin = Math.min(0, p.sigma2), xmax = Math.max(0, p.sigma1);
    const r = Math.max(p.radius, 1e-9);
    const spanX = Math.max(xmax - xmin, 1e-9), spanY = 2 * r;
    const pad = 34;
    const k = Math.min((width - 2 * pad) / spanX, (height - 2 * pad) / spanY);
    const ox = width / 2 - k * (xmin + xmax) / 2;   /* screen x of sigma = 0 */
    const oy = height / 2;                          /* screen y of tau = 0 */
    const X = (sig: number) => ox + k * sig;
    const Y = (tauUp: number) => oy - k * tauUp;    /* tauUp is the plotted (upward) coordinate */

    /* axes */
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(8, oy); ctx.lineTo(width - 8, oy);
    ctx.moveTo(X(0), 8); ctx.lineTo(X(0), height - 8);
    ctx.stroke();
    label(ctx, 'σ', width - 8, oy + 12, '#666', 'right');
    label(ctx, 'τ (+ down)', X(0) + 6, height - 12, '#666', 'left');

    /* circle */
    ctx.strokeStyle = '#1f77b4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(X(p.center), oy, k * p.radius, 0, 2 * Math.PI);
    ctx.stroke();

    /* principal stresses */
    ctx.fillStyle = '#1f77b4';
    /* names only, inside the circle and above the axis (the values are listed under the plots) */
    for (const [v, name, side] of [[p.sigma1, 'σ₁', 'left'], [p.sigma2, 'σ₂', 'right']] as const) {
      ctx.beginPath(); ctx.arc(X(v), oy, 3, 0, 2 * Math.PI); ctx.fill();
      if (p.radius > 0) label(ctx, name, X(v) + (side === 'left' ? -6 : 6), oy - 10, '#1f77b4', side === 'left' ? 'right' : 'left');
    }

    /* diameter through X' and Y' */
    const xp = mohrPoint({ sigma: t.sigmaX, tau: t.tauXY });
    const yp = mohrPoint({ sigma: t.sigmaY, tau: -t.tauXY });
    ctx.strokeStyle = '#d62728';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(X(xp.x), Y(xp.y)); ctx.lineTo(X(yp.x), Y(yp.y));
    ctx.stroke();

    /* original x-face point (hollow) */
    const x0 = mohrPoint({ sigma: sigmaX, tau: tauXY });
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(X(x0.x), Y(x0.y), 5, 0, 2 * Math.PI); ctx.stroke();
    label(ctx, 'X', X(x0.x) + 8, Y(x0.y) - 8, '#555', 'left');

    /* transformed points */
    ctx.fillStyle = '#d62728';
    ctx.beginPath(); ctx.arc(X(xp.x), Y(xp.y), 5, 0, 2 * Math.PI); ctx.fill();
    label(ctx, "X'", X(xp.x) + 8, Y(xp.y) + 10, '#d62728', 'left');
    ctx.fillStyle = '#ff9896';
    ctx.beginPath(); ctx.arc(X(yp.x), Y(yp.y), 4, 0, 2 * Math.PI); ctx.fill();
    label(ctx, "Y'", X(yp.x) - 8, Y(yp.y) - 10, '#d62728', 'right');
  }, [sigmaX, sigmaY, tauXY, theta, width, height]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: `${width}px`, maxWidth: '100%', height: 'auto', aspectRatio: `${width} / ${height}`, border: '1px solid #ccc', borderRadius: 4 }}
      role="img"
      aria-label="Mohr's circle"
    />
  );
};

export default MohrsCircle;
