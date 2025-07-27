import React, { useRef, useEffect } from 'react';

interface StressElementProps {
  sigmaX: number;
  sigmaY: number;
  tauXY: number;
  theta: number;
  width: number;
  height: number;
}

const StressElement: React.FC<StressElementProps> = ({ sigmaX, sigmaY, tauXY, theta, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = width / 2;
    const centerY = height / 2;
    const size = Math.min(width, height) * 0.6;
    const scale = size / 200;

    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((theta * Math.PI) / 180);
    ctx.translate(-centerX, -centerY);

    // Draw the element
    ctx.strokeRect(centerX - size / 2, centerY - size / 2, size, size);

    // Draw stress arrows
    // Sigma X
    drawArrow(ctx, centerX + size / 2, centerY, centerX + size / 2 + sigmaX * scale, centerY, 'red');
    drawArrow(ctx, centerX - size / 2, centerY, centerX - size / 2 - sigmaX * scale, centerY, 'red');

    // Sigma Y
    drawArrow(ctx, centerX, centerY - size / 2, centerX, centerY - size / 2 - sigmaY * scale, 'blue');
    drawArrow(ctx, centerX, centerY + size / 2, centerX, centerY + size / 2 + sigmaY * scale, 'blue');

    // Tau XY
    drawArrow(ctx, centerX + size / 2, centerY, centerX + size / 2, centerY - tauXY * scale, 'green');
    drawArrow(ctx, centerX - size / 2, centerY, centerX - size / 2, centerY + tauXY * scale, 'green');
    drawArrow(ctx, centerX, centerY + size / 2, centerX + tauXY * scale, centerY + size / 2, 'green');
    drawArrow(ctx, centerX, centerY - size / 2, centerX - tauXY * scale, centerY - size / 2, 'green');

    ctx.restore();
  }, [sigmaX, sigmaY, tauXY, theta, width, height]);

  const drawArrow = (
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: string
  ) => {
    const headlen = 10;
    const dx = toX - fromX;
    const dy = toY - fromY;
    const angle = Math.atan2(dy, dx);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;

    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  };

  return <canvas ref={canvasRef} width={width} height={height} style={{ border: '1px solid black' }} />;
};

export default StressElement;
