# Stress Transformation Visualizer

An interactive tool for learning plane-stress transformation. Set σx, σy and τxy with sliders, rotate the element by
θ, and see at once:

- the rotated stress element with the transformed stresses σx′, σy′ and τx′y′ drawn on its faces;
- Mohr's circle, with the original point X, the transformed points X′ and Y′, and the principal stresses σ₁ and σ₂;
- the transformed stresses, principal stresses and their plane angle θp, and the maximum in-plane shear stress.

**Live:** https://dpcfd.com/stress-transformation-app/

## Sign conventions

- Normal stress is positive in tension.
- τxy is positive when it acts in +y on the +x face (and in +x on the +y face).
- θ rotates the element counter-clockwise from the x axis.
- On Mohr's circle, shear is plotted positive downwards, so the point X′ turns counter-clockwise by 2θ as the element
  turns counter-clockwise by θ.

The transformation equations are

```
σx′  = (σx + σy)/2 + (σx − σy)/2 · cos 2θ + τxy · sin 2θ
σy′  = (σx + σy)/2 − (σx − σy)/2 · cos 2θ − τxy · sin 2θ
τx′y′ = −(σx − σy)/2 · sin 2θ + τxy · cos 2θ
```

## Code

- `src/stress.ts`: the transformation, principal stresses and Mohr's-circle mapping, used by every view.
- `src/stress.test.ts`: tests of the maths (θ = 0 and 90°, invariants, principal planes, the 2θ rotation on the circle).
- `src/components/`: the controls, the stress element and Mohr's circle (HTML canvas).

Built with React, TypeScript and Bootstrap, starting from Create React App.

## Running it

```
npm install
npm start          # development server at http://localhost:3000
npm test           # run the tests
npm run deploy     # build and publish to the gh-pages branch
```
