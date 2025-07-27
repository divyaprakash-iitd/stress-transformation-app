import React, { useRef, useEffect } from 'react';

interface MohrsCircleProps {
  sigmaX: number;
  sigmaY: number;
  tauXY: number;
  theta: number;
  width: number;
  height: number;
}

const MohrsCircle: React.FC<MohrsCircleProps> = ({ sigmaX, sigmaY, tauXY, theta, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = width / 2;
    const centerY = height / 2;
    const sigmaAvg = (sigmaX + sigmaY) / 2;
    const R = Math.sqrt(Math.pow((sigmaX - sigmaY) / 2, 2) + Math.pow(tauXY, 2));
    const scale = Math.min(width, height) / (2.5 * (R + Math.abs(sigmaAvg)));

    ctx.clearRect(0, 0, width, height);

    // Draw axes
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.strokeStyle = '#ccc';
    ctx.stroke();

    // Draw Mohr's circle
    ctx.beginPath();
    ctx.arc(centerX + sigmaAvg * scale, centerY, R * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = 'blue';
    ctx.stroke();

    // Draw transformed point
    const angleRad = (theta * Math.PI) / 180;
    const sigmaPrimeX = sigmaAvg + R * Math.cos(2 * angleRad);
    const tauPrimeXY = R * Math.sin(2 * angleRad);

    ctx.beginPath();
    ctx.arc(centerX + sigmaPrimeX * scale, centerY - tauPrimeXY * scale, 5, 0, 2 * Math.PI);
    ctx.fillStyle = 'red';
    ctx.fill();
  }, [sigmaX, sigmaY, tauXY, theta, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} style={{ border: '1px solid black' }} />;
};

export default MohrsCircle;
