# Computational validation

Executed 26 December 2026 with Node.js 24.24.0.
```sh
node --check model.js
node --check app.js
node test-model.js
```

**74,126 assertions passed.** Independent matrix Born probability checks use explicit tensor products and a density-matrix trace; other checks cover random settings, normalization/nonnegative probability, marginals/no-signalling, deterministic local strategies, ideal maximum, visibility and loss limits, concurrence/purity, count conservation, missing-data cases and seeded repeatability.

Exact default |S|=2.8284271247461903. Exact maximal-state threshold V=0.7071067811865475.

Fixed seed 17, 100,000 pairs per model, default analyzer settings and global detector efficiencies 1:

| Source | Signed S all | Signed S coincidence | Game win fraction | Coincidences |
|---|---:|---:|---:|---:|
| Φ+ | 2.833846 | 2.833846 | 0.85423 | 100000 |
| Singlet | -2.819749 | -2.819749 | 0.14753 | 100000 |
| Separable | 1.435144 | 1.435144 | 0.67921 | 100000 |
| Local angle | 2.024691 | 2.024691 | 0.75308 | 100000 |
| Local selective | 1.524298 | 4.000000 | 0.69021 | 25308 |

The local-angle finite-sample result slightly exceeds 2; its exact prediction is 2. The quantum estimate slightly exceeds 2√2; its exact prediction is 2√2. These are expected sampling fluctuations, not evidence for impossible correlations. The selective local model deliberately retains only setting-matched events; postselected |S|=4 is not a genuine violation of the local bound. All-trial expected S=1.5 for this strategy.

Independent losses: ηA=.48, ηB=.71, seed 18, 100,000 pairs; measured signed S all=1.280432, coincidence=2.861288; exact all=1.265528, coincidence=2.828427. Tolerances in tests are fixed sanity thresholds, not guaranteed error bars.

No physical apparatus, independent experimental data or pedagogical outcome validation. Standalone TeX source not separately compiled. Live desktop browser check pending.
