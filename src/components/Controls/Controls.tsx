
import React from 'react';

interface ControlsProps {
  sigmaX: number;
  setSigmaX: (value: number) => void;
  sigmaY: number;
  setSigmaY: (value: number) => void;
  tauXY: number;
  setTauXY: (value: number) => void;
  theta: number;
  setTheta: (value: number) => void;
}

const Controls: React.FC<ControlsProps> = ({
  sigmaX,
  setSigmaX,
  sigmaY,
  setSigmaY,
  tauXY,
  setTauXY,
  theta,
  setTheta,
}) => {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">Stress Controls</h5>
        <div className="mb-3">
          <label htmlFor="sigmaX" className="form-label">Sigma X (σx)</label>
          <input
            type="range"
            className="form-range"
            min="-100"
            max="100"
            id="sigmaX"
            value={sigmaX}
            onChange={(e) => setSigmaX(Number(e.target.value))}
          />
          <span>{sigmaX}</span>
        </div>
        <div className="mb-3">
          <label htmlFor="sigmaY" className="form-label">Sigma Y (σy)</label>
          <input
            type="range"
            className="form-range"
            min="-100"
            max="100"
            id="sigmaY"
            value={sigmaY}
            onChange={(e) => setSigmaY(Number(e.target.value))}
          />
          <span>{sigmaY}</span>
        </div>
        <div className="mb-3">
          <label htmlFor="tauXY" className="form-label">Tau XY (τxy)</label>
          <input
            type="range"
            className="form-range"
            min="-100"
            max="100"
            id="tauXY"
            value={tauXY}
            onChange={(e) => setTauXY(Number(e.target.value))}
          />
          <span>{tauXY}</span>
        </div>
        <div className="mb-3">
          <label htmlFor="theta" className="form-label">Rotation Angle (θ)</label>
          <input
            type="range"
            className="form-range"
            min="0"
            max="360"
            id="theta"
            value={theta}
            onChange={(e) => setTheta(Number(e.target.value))}
          />
          <span>{theta}°</span>
        </div>
      </div>
    </div>
  );
};

export default Controls;
