import React, { useState } from 'react';
import './App.css';
import Controls from './components/Controls/Controls';
import StressElement from './components/StressElement/StressElement';
import MohrsCircle from './components/MohrsCircle/MohrsCircle';
import { transform, principal } from './stress';

function App() {
  const [sigmaX, setSigmaX] = useState(50);
  const [sigmaY, setSigmaY] = useState(-30);
  const [tauXY, setTauXY] = useState(40);
  const [theta, setTheta] = useState(30);

  const s = { sigmaX, sigmaY, tauXY };
  const t = transform(s, theta);
  const p = principal(s);

  return (
    <div className="container mt-5 mb-5">
      <h1 className="text-center">Stress Transformation Visualizer</h1>
      <p className="text-center text-muted">
        Set a plane stress state, rotate the element, and see the transformed stresses on the element and on Mohr's circle.
      </p>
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
          <div className="card mt-3">
            <div className="card-body small text-muted">
              <h6 className="card-title text-body">Sign conventions</h6>
              Normal stress is positive in tension. τxy is positive when it acts in +y on the +x face.
              θ rotates the element counter-clockwise from x. On Mohr's circle, shear is plotted
              positive downwards, so the point X′ turns counter-clockwise by 2θ as the element turns by θ.
            </div>
          </div>
        </div>
        <div className="col-md-8">
          <div className="row">
            <div className="col-md-6 text-center">
              <h5>Stress Element</h5>
              <StressElement sigmaX={sigmaX} sigmaY={sigmaY} tauXY={tauXY} theta={theta} width={300} height={300} />
              <p className="small mt-1">
                <span style={{ color: '#d62728' }}>σx′</span> · <span style={{ color: '#1f77b4' }}>σy′</span> ·{' '}
                <span style={{ color: '#2ca02c' }}>τx′y′</span>
              </p>
            </div>
            <div className="col-md-6 text-center">
              <h5>Mohr's Circle</h5>
              <MohrsCircle sigmaX={sigmaX} sigmaY={sigmaY} tauXY={tauXY} theta={theta} width={300} height={300} />
              <p className="small mt-1">X: x face at θ = 0 · <span style={{ color: '#d62728' }}>X′, Y′</span>: faces at θ</p>
            </div>
          </div>
          <div className="row mt-3">
            <div className="col-md-12">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Calculated Values</h5>
                  <p>Transformed stresses at θ = {theta}°:</p>
                  <ul>
                    <li>σx′: {t.sigmaX.toFixed(2)}</li>
                    <li>σy′: {t.sigmaY.toFixed(2)}</li>
                    <li>τx′y′: {t.tauXY.toFixed(2)}</li>
                  </ul>
                  <p>Principal stresses:</p>
                  <ul>
                    <li>σ₁: {p.sigma1.toFixed(2)}, on the plane at θp = {p.thetaP1.toFixed(1)}°</li>
                    <li>σ₂: {p.sigma2.toFixed(2)}, on the plane at θp + 90°</li>
                  </ul>
                  <p className="mb-0">Maximum in-plane shear stress: {p.radius.toFixed(2)}, at θp ± 45°</p>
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
