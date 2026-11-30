/*
 * Plane-stress transformation.
 *
 * Sign conventions (as in most mechanics of materials texts):
 *  - Normal stress is positive in tension.
 *  - tau_xy is positive when it acts in +y on the +x face (and so, by moment
 *    balance, in +x on the +y face).
 *  - theta rotates the x'y' axes counter-clockwise from the xy axes.
 */

export interface PlaneStress {
  sigmaX: number;
  sigmaY: number;
  tauXY: number;
}

export interface Transformed {
  sigmaX: number;  // sigma_x' on the face whose normal is x'
  sigmaY: number;  // sigma_y'
  tauXY: number;   // tau_x'y'
}

export interface Principal {
  center: number;      // (sigma_x + sigma_y) / 2
  radius: number;      // radius of Mohr's circle = maximum in-plane shear stress
  sigma1: number;      // larger principal stress
  sigma2: number;      // smaller principal stress
  thetaP1: number;     // angle (deg, CCW from x, in (-90, 90]) of the plane on which sigma1 acts
}

const deg = Math.PI / 180;

export function transform(s: PlaneStress, thetaDeg: number): Transformed {
  const c = Math.cos(2 * thetaDeg * deg);
  const sn = Math.sin(2 * thetaDeg * deg);
  const avg = (s.sigmaX + s.sigmaY) / 2;
  const half = (s.sigmaX - s.sigmaY) / 2;
  return {
    sigmaX: avg + half * c + s.tauXY * sn,
    sigmaY: avg - half * c - s.tauXY * sn,
    tauXY: -half * sn + s.tauXY * c,
  };
}

export function principal(s: PlaneStress): Principal {
  const center = (s.sigmaX + s.sigmaY) / 2;
  const half = (s.sigmaX - s.sigmaY) / 2;
  const radius = Math.hypot(half, s.tauXY);
  /* sigma1 acts on the plane at theta_p1 = atan2(2 tau, sigma_x - sigma_y) / 2 */
  let thetaP1 = radius === 0 ? 0 : Math.atan2(s.tauXY, half) / 2 / deg;
  if (thetaP1 <= -90) thetaP1 += 180;
  return { center, radius, sigma1: center + radius, sigma2: center - radius, thetaP1 };
}

/*
 * Mohr's circle point for the x' face, using the convention that shear is
 * plotted positive downwards: the point is (sigma_x', -tau_x'y') in (sigma, tau-up)
 * coordinates. With that convention a counter-clockwise rotation of the element
 * by theta moves the point counter-clockwise by 2*theta around the circle.
 */
export function mohrPoint(t: { sigma: number; tau: number }): { x: number; y: number } {
  return { x: t.sigma, y: -t.tau };
}
