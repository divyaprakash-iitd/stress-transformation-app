import React, { useState } from 'react';
import './App.css';
import Controls from './components/Controls/Controls';
import StressElement from './components/StressElement/StressElement';
import MohrsCircle from './components/MohrsCircle/MohrsCircle';

function App() {
  const [sigmaX, setSigmaX] = useState(50);
  const [sigmaY, setSigmaY] = useState(-30);
  const [tauXY, setTauXY] = useState(40);
  const [theta, setTheta] = useState(30);

  const sigmaAvg = (sigmaX + sigmaY) / 2;
  const R = Math.sqrt(Math.pow((sigmaX - sigmaY) / 2, 2) + Math.pow(tauXY, 2));

  const sigmaPrimeX = sigmaAvg + ((sigmaX - sigmaY) / 2) * Math.cos(2 * (theta * Math.PI / 180)) + tauXY * Math.sin(2 * (theta * Math.PI / 180));
  const sigmaPrimeY = sigmaAvg - ((sigmaX - sigmaY) / 2) * Math.cos(2 * (theta * Math.PI / 180)) - tauXY * Math.sin(2 * (theta * Math.PI / 180));
  const tauPrimeXY = -((sigmaX - sigmaY) / 2) * Math.sin(2 * (theta * Math.PI / 180)) + tauXY * Math.cos(2 * (theta * Math.PI / 180));

  const principalStress1 = sigmaAvg + R;
  const principalStress2 = sigmaAvg - R;
  const maxShearStress = R;

  return (
    <div className="container mt-5">
      <h1 className="text-center">Stress Transformation Visualizer</h1>
      <div className="row">
        <div className="col-md-4">
          <Controls
            sigmaX={sigmaX}
            setSigmaX={setSigmaX}
            sigmaY={sigmaY}
            setSigmaY={setSigmaY}
            tauXY={tauXY}
            setTauXY={setTauXY}
            theta={theta}
            setTheta={setTheta}
          />
        </div>
        <div className="col-md-8">
          <div className="row">
            <div className="col-md-6">
              <h5 className="text-center">Stress Element</h5>
              <StressElement sigmaX={sigmaX} sigmaY={sigmaY} tauXY={tauXY} theta={theta} width={300} height={300} />
            </div>
            <div className="col-md-6">
              <h5 className="text-center">Mohr's Circle</h5>
              <MohrsCircle sigmaX={sigmaX} sigmaY={sigmaY} tauXY={tauXY} theta={theta} width={300} height={300} />
            </div>
          </div>
          <div className="row mt-3">
            <div className="col-md-12">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Calculated Values</h5>
                  <p>Transformed Stresses:</p>
                  <ul>
                    <li>σx': {sigmaPrimeX.toFixed(2)}</li>
                    <li>σy': {sigmaPrimeY.toFixed(2)}</li>
                    <li>τx'y': {tauPrimeXY.toFixed(2)}</li>
                  </ul>
                  <p>Principal Stresses:</p>
                  <ul>
                    <li>σ₁: {principalStress1.toFixed(2)}</li>
                    <li>σ₂: {principalStress2.toFixed(2)}</li>
                  </ul>
                  <p>Maximum Shear Stress: {maxShearStress.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
