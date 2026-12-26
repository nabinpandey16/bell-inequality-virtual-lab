# Bell's Inequality & Quantum Entanglement Virtual Laboratory

[Open the interactive laboratory](https://nabinpandey16.github.io/bell-inequality-virtual-lab/)

I developed this research-inspired teaching lab for undergraduate students, as part of my virtual physics laboratory collection. The goal is to go beyond an animation: students can choose a source, rotate analyzers, generate synthetic photon-pair trials, calculate CHSH correlations, quantify uncertainty, and critically investigate the assumptions behind Bell tests.

## Experiments

- **Bell–CHSH bench:** Alice and Bob each have two adjustable linear-polarization settings. The source can produce a real coherent two-qubit state, a singlet, a separable mixture, a local hidden-angle strategy, or a deliberately selective local detection strategy. Each emitted pair generates independent uniform setting bits, two outcomes, and detector flags. Inspect individual events and the four coincidence counts, estimate signed and absolute CHSH values, compare all-trial and coincidence-only analyses, and record runs.
- **State and noise explorer:** change the mixing angle and white-noise visibility; see the density matrix, purity, concurrence and ideal maximum CHSH value. Perform independent visibility sweeps and compare estimates with the exact curve. Entanglement alone does not imply CHSH violation.
- **Detection loophole challenge:** inspect a fully local model that produces an apparent algebraic maximum |S|=4 when coincidences are postselected; then analyze all emitted pairs using a predeclared +1 assignment for no-clicks. Compare independent detector losses.

## Physics and convention

Linear polarization angle θ is a physical analyzer angle in degrees (period 180°). The + port corresponds to the state rotated by θ from H, and the measurement operator in the H/V basis is:

```math
M(\theta)=\cos(2\theta)\sigma_z+\sin(2\theta)\sigma_x.
```

For the coherent state `cos(χ)|HH⟩ + sin(χ)|VV⟩` mixed with I/4 with weight 1−V:

```math
m_A=V\cos(2\chi)\cos(2a_x),\quad m_B=V\cos(2\chi)\cos(2b_y),
```

```math
E_{xy}=V[\cos(2a_x)\cos(2b_y)+\sin(2\chi)\sin(2a_x)\sin(2b_y)].
```

Joint probabilities are (1+A m_A+B m_B+AB E)/4 for A,B=±1. The singlet has zero marginal means and E=−V cos[2(a−b)]. The separable mixture removes the off-diagonal terms of the coherent state; the ideal expectation is V cos(2a)cos(2b), with identical marginals. Each independent emitted pair receives random settings x,y in {0,1}. The local angle model samples λ uniform on [0,180°), yields threshold outcomes sign(cos[2(a−λ)]) and sign(cos[2(b−λ)]), and with probability 1−V instead uses independent random local signs. Its exact E=V(1−δ/45°), where δ is the shortest angular separation modulo 180°, in [0,90°].

The signed CHSH combination is S=E00+E01+E10−E11, with |S|≤2 for local models (under measurement independence). The ideal quantum upper bound is 2√2. For Φ+ at the default angles 0°, 45°, 22.5°, −22.5°, S=2√2. Singlet gives a negative S for the same convention: the displayed absolute CHSH value is large but the fixed CHSH game win rate is low unless one side's outcomes are relabeled in advance. The exact game relation w=1/2+S/8 assumes independent, uniform settings. The observed win fraction and equally weighted observed CHSH estimate may differ slightly from this relation due to random setting counts.

For the noisy coherent state the correlation tensor is diagonal with entries V sin(2χ), −V sin(2χ), V. The Horodecki criterion gives the ideal maximum 2V sqrt(1+sin²(2χ)). Its concurrence from the X-state density matrix is max(0,V sin(2χ)−(1−V)/2). Singlet uses χ=45°. The separable state has zero concurrence and ideal maximum 2V. Noisy maximally entangled states become entangled for V>1/3, but can violate CHSH only for V>1/√2. Density matrix values in the UI are theoretical; no two-qubit state tomography or physical reconstruction is claimed. 

## Detector accounting and uncertainty

Ordinary independent losses remove each local result with probability 1−η. Record raw 0 for no-click. For all-trial analysis, assign each missing local value +1 *before* computing correlations or game wins. Coincidence correlations use only pairs with both clicks; without both-click samples an estimate is undefined, never zero-filled. For independent losses the ideal conditional correlation is unchanged, but the all-trial correlation becomes ηAηB E + ηA(1−ηB)mA + (1−ηA)ηB mB + (1−ηA)(1−ηB). Statistical errors are sample standard errors of ±1 products, conditional on setting counts: SE(E)=sqrt((1−E²)/(N−1)); SE(S) combines the four stratum variances. This is not a boundary-safe interval, and a zero estimate of SE does not imply exact knowledge. Sample estimates may exceed theoretical bounds by chance.

The selective local model chooses independent target bits x*,y* and a shared sign R before measurement. Alice clicks only if x=x*, output R; Bob clicks only if y=y*, output R(−1)^(x*y*). On coincidence trials AB=(−1)^(xy), so S=4 even though each local response depends only on its own setting and the shared variables; ideal retention is 25%. With all emitted trials and assigned +1 on no-clicks, S=1.5 at ηA=ηB=1. This is a teaching counterexample to inappropriate postselection, not a model of real hardware. No-click efficiencies in this model add independent loss after the selective response.

A one-sided Hoeffding upper bound exp[−2N max(0,ŵ−0.75)²] is calculated only for the all-trial game, under independent uniform settings and a single fixed-size, preplanned local benchmark experiment. It is conservative; no postselected p-value or multiple-testing correction is offered. The no-signalling panel compares local assigned +1 marginal fractions across remote setting choices; small differences can arise from finite sample fluctuations. Neither simulation nor statistical output establishes a real experimental Bell violation.

## Run, reproduce, export

No build step, external runtime service, or dependencies required. Open index.html in a modern browser or serve locally:

```sh
python -m http.server 8000
node --check model.js
node --check app.js
node test-model.js
```

- `model.js`: ideal moments, independent seeded event sampling, detector model, exact predictions and statistics.
- `index.html`, `style.css`, `app.js`: original interactive interface and Canvas instrument drawings.
- `equations.tex`: standalone LaTeX source; formulas also render as native MathML.
- `test-model.js`, `VALIDATION.md`: reproducible computational validation.
- **Export active trials** saves every emitted event, including losses, settings, assigned product and game win. Export raw before replacing the active run.
- **Record run / sweep** saves aggregate counts and sufficient run settings; **Export recorded CSV** writes four setting rows per run or visibility point. The notebook is session-local (40 records); it does not upload measurements. The Markdown report includes a conclusion field.
- Applying the base seed resets the stream relative to retained record IDs. Clear recorded measurements and apply the seed for repeatable action order; each raw and aggregate row includes its effective seed. Random event inspection only chooses which already-recorded event to display; it never changes the sample.

## Suggested sequence

1. Predict the quantum result at the four default settings. Acquire 200 and 20,000 pairs and compare sampling variation. Try a common analyzer angle: does entanglement guarantee a violation for every setting choice?
2. Choose the coherent, singlet, separable and local angle models. Compare both signed and absolute S; distinguish a finite-sample value from an exact prediction.
3. Set visibility V=0.5 at χ=45°; explain why concurrence is positive but ideal |S|max<2. Use the sweep to investigate the threshold. Hide theoretical predictions before forming a hypothesis.
4. Activate selective detection and explain how |S|coinc=4 is produced by local responses; recover the all-trial result using every event. Compare with independent losses.
5. Write a conclusion discussing measurement independence, locality, selection, uncertainty, and why local marginals cannot transmit messages.

## Limitations

An ideal two-qubit probability simulator, not a real experiment. No spacelike-separated switching, timing/coincidence windows, multipair events, dark counts, hardware calibration, finite optical bandwidth, real drift, or physical communication channels. Computational checks benchmark the mathematical model; they do not independently validate quantum mechanics or student learning. The threshold and p-bound apply only under the stated assumptions. Visualization is schematic, not a time-dependent optical field solution. 

## Research references (accessed December 26, 2026)

- J. F. Clauser, M. A. Horne, A. Shimony, R. A. Holt (1969), *Proposed Experiment to Test Local Hidden-Variable Theories*, Phys. Rev. Lett. 23, 880–884. [DOI](https://doi.org/10.1103/PhysRevLett.23.880).
- [IBM Quantum Learning: CHSH game](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game) — uniform settings, success probabilities and local bound.
- [IBM Quantum documentation: CHSH inequality](https://quantum.cloud.ibm.com/docs/en/tutorials/chsh-inequality) — Bell state and quantum measurement.
- R. Horodecki et al. (1995), *Violating Bell inequality by mixed spin-1/2 states: necessary and sufficient condition*, Physics Letters A 200, 340–344. [DOI](https://doi.org/10.1016/0375-9601(95)00214-N).
- [2022 Nobel Prize in Physics, popular information](https://www.nobelprize.org/uploads/2022/10/popular-physicsprize2022-3.pdf) — experimental context.
- [Giustina et al. (2015), significant-loophole-free test with entangled photons, NIST publication record](https://www.nist.gov/publications/significant-loophole-free-test-bells-theorem-entangled-photons) — importance of experimental loopholes.

## Acknowledgement

Developed for Nabin Pandey's undergraduate virtual physics labs, with assistance from OpenAI ChatGPT and Nabin's Physics Tutor and Scientific Analysis workflows. The referenced sources inform the physics; the implementation, diagrams, and generated data are original and synthetic. No institutional affiliation or endorsement is implied.
