# Antti’s Brain III · Echo Hunt

Three moons remember a strike. Listen too late and the loudest echo can point you to the wrong one.

![Three connected wave rings in free flight](preview.jpg)

Download [index.html](index.html) with GitHub’s download button and open it locally in Edge or Chrome. Everything runs offline in one file. No build or server required.

## Try this first

Choose **Echo hunt**. One randomly chosen ring has already received a pulse. Its waves and velocities have been cleared. The game sends three identical probe pulses and measures the response on the opposite side of each ring.

1. Select **Turn only · 108–207** and note the strongest score.
2. Switch to **Turn only · 180–279** before guessing. Watch whether the winner changes. Every replay restores the same hidden trace and repeats the probe from zero fast state.
3. Choose **Neither**. All three scores should tie. Switch back to the early window to make your guess. There are five rounds.

In **Free flight**, click a moon to strike it, or select with 1–3 and press Space. The circular arrow toggles automatic pulses. Drag to turn, fly with WASD, rise or dive with Q/E, accelerate with Shift, scroll to move, press R for home and H to hide controls. Sound adds launch tones.

**Probe all** clears waves, suspends writing for 208 ticks, and measures the three responses. Reset field clears everything. The question mark menu can shift the trace one moon and reprobe. The bar chart runs the seeded benchmark at fixed settings independently of free flight.

## What computes

This is a reduced model inspired by [ClockfieldAstra63](https://github.com/anttiluode/ClockfieldAstra63). Three 128-site rings are linked by three strings with 50 interior sites each. Each site holds a two-component displacement, velocity and scalar trace m. Ring springs penalize the squared difference between the next displacement and the current displacement rotated by an angle. String springs have ordinary stiffness 0.64. The display projects 3D ribbons onto a canvas. Displacements bend the ribbons, wave magnitude brightens the points, and the large glass spheres are visual markers.

For a ring edge the angle is (2π/128) × 2h/(1+h), where h = κ(1 − 0.63m). At κ = 1/3 and zero trace, a full trip rotates polarization by π. Inertia is 1 + 0.85m. Turn-only sets inertia to one. Inertia-only uses h = κ. Neither removes both dependencies while retaining the base rotation. These interventions apply during probing only. The solver refreshes rotations every four steps.

The trace update adds 0.85 e(1 − m)/(1 + e) when writing, where e is squared local speed, and subtracts 0.00042m each tick even during readout. Damping multiplies velocity by 0.996 per tick. The display clock targets 100 ticks per second. The numerical step is 0.48.

## Can the field reveal which moon was struck?

Run `node test.cjs` for the 90-trial check and 10,000 driven steps. Run `node windows.cjs` for the window sweep. Both extract the solver from index.html. No packages required.

The first check (seed 81491, 30 settings × 3 sources) gets **84/90** with both mechanisms, **90/90** with turning alone and **60/90** with inertia alone. Clearing the trace, disabling writing, or disconnecting both trace couplings gives **30/90** each. Rotating the trace to the next moon gives **0/90** against the original labels. Simply picking the largest mean stored trace gets **90/90**.

The second check uses seed 631219, 100 settings × 3 sources. Each setting samples strength in [0.25, 1.25), integer offset −12 through 12, and 140–299 write ticks. The score sums squared receiver displacement over 100 ticks, indexed from zero after the first probe step. Highest score wins and exact ties go to Aura. All columns use copies of identical written states.

| Window | Both | Turn only | Inertia only | Neither |
| --- | ---: | ---: | ---: | ---: |
| 80–179 | 219 | 300 | 162 | 100 |
| 108–207 | 264 | 300 | 186 | 100 |
| 140–239 | 267 | 300 | 189 | 100 |
| 180–279 | 273 | 78 | 207 | 100 |
| 220–319 | 168 | 192 | 153 | 100 |
| 260–359 | 171 | 162 | 177 | 100 |

**Timing changes which readout works.** The same turn-only trajectory gives 300/300 early and 78/300 later. This measures a particular decision rule. A late mistake does not imply that the field has forgotten. The symmetric source triplets are matched repeats and the windows overlap. These are exploratory simulations in a noise-free parameter range.

Memory here is explicitly engineered. Reading it directly already solves the task. This test establishes a way to interrogate a stored pattern through waves. It does not establish a computational advantage, autonomous learning, or the nonlinear harmonic mechanism in the original annular PDE.
