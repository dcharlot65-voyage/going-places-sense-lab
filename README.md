# going-places-sense-lab

Interactive **STEAM Physics & Optics Solvers** extracted from [Going Places STEAM](https://steam.voyagetracable.com) (`Six Seasons · 48 Episodes · 2.2 km x 2.2 km 3D Archipelago`):

- **2D Chladni Plate Acoustics**: Eigenmode nodal-line field evaluation $a \sin(\pi n x)\sin(\pi m y) + b \sin(\pi m x)\sin(\pi n y)$.
- **Kuramoto Firefly Synchronization**: Coupled oscillator network with RK4 time-stepping and complex order parameter $R \in [0, 1]$.
- **Geometric Optics**: Snell refraction, total internal reflection critical angle, and thin-lens magnification solver.

## Verification

```bash
npm test
```

## License

Dual-licensed under [MIT](./LICENSE-MIT) OR [Apache-2.0](./LICENSE-APACHE), copyright Voyage Tracable, LLC ([voyagetracable.com](https://voyagetracable.com)).
