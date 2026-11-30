import { transform, principal, mohrPoint } from './stress';

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol);
const cases = [
  { sigmaX: 50, sigmaY: -30, tauXY: 40 },
  { sigmaX: -80, sigmaY: 20, tauXY: -60 },
  { sigmaX: 10, sigmaY: 10, tauXY: 0 },
  { sigmaX: 0, sigmaY: 0, tauXY: 75 },
  { sigmaX: 100, sigmaY: -100, tauXY: 100 },
];

describe('transform', () => {
  test('theta = 0 returns the original stresses', () => {
    for (const s of cases) {
      const t = transform(s, 0);
      close(t.sigmaX, s.sigmaX); close(t.sigmaY, s.sigmaY); close(t.tauXY, s.tauXY);
    }
  });

  test('theta = 90 swaps sigma_x and sigma_y and flips the shear sign', () => {
    for (const s of cases) {
      const t = transform(s, 90);
      close(t.sigmaX, s.sigmaY); close(t.sigmaY, s.sigmaX); close(t.tauXY, -s.tauXY);
    }
  });

  test('sigma_x + sigma_y and the Mohr radius are invariant', () => {
    for (const s of cases) {
      const p = principal(s);
      for (let th = -180; th <= 360; th += 7.5) {
        const t = transform(s, th);
        close(t.sigmaX + t.sigmaY, s.sigmaX + s.sigmaY);
        close(Math.hypot((t.sigmaX - t.sigmaY) / 2, t.tauXY), p.radius);
      }
    }
  });

  test('textbook example: sigma_x = 50, sigma_y = -30, tau_xy = 40, theta = 30', () => {
    const t = transform(cases[0], 30);
    close(t.sigmaX, 64.641016, 1e-5);
    close(t.sigmaY, -44.641016, 1e-5);
    close(t.tauXY, -14.641016, 1e-5);
  });
});

describe('principal', () => {
  test('at theta_p1 the shear vanishes and sigma_x\' = sigma_1', () => {
    for (const s of cases) {
      const p = principal(s);
      const t = transform(s, p.thetaP1);
      close(t.tauXY, 0, 1e-9);
      close(t.sigmaX, p.sigma1, 1e-9);
      close(t.sigmaY, p.sigma2, 1e-9);
      expect(p.thetaP1).toBeGreaterThan(-90);
      expect(p.thetaP1).toBeLessThanOrEqual(90);
    }
  });

  test('maximum in-plane shear is at theta_p1 + 45 degrees', () => {
    for (const s of cases) {
      const p = principal(s);
      close(Math.abs(transform(s, p.thetaP1 + 45).tauXY), p.radius, 1e-9);
    }
  });
});

describe('mohrPoint', () => {
  test('the x\' point lies on the circle and turns counter-clockwise by 2 theta', () => {
    for (const s of cases) {
      const p = principal(s);
      if (p.radius === 0) continue;
      const a0 = (() => { const q = mohrPoint({ sigma: s.sigmaX, tau: s.tauXY }); return Math.atan2(q.y, q.x - p.center); })();
      for (const th of [10, 30, 45, 80, 135]) {
        const t = transform(s, th);
        const q = mohrPoint({ sigma: t.sigmaX, tau: t.tauXY });
        close(Math.hypot(q.x - p.center, q.y), p.radius, 1e-9);
        const turned = Math.atan2(q.y, q.x - p.center) - a0;
        close(Math.cos(turned), Math.cos(2 * th * Math.PI / 180), 1e-9);
        close(Math.sin(turned), Math.sin(2 * th * Math.PI / 180), 1e-9);
      }
    }
  });
});
