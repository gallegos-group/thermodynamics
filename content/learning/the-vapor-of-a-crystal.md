---
{
  "title": "The vapor of a crystal",
  "description": "Set two sums equal, and predict the vapor pressure of solid argon over a thousandfold range.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive a vapor pressure by equating chemical potentials.",
    "Read the slope of ln P as a heat."
  ],
  "prerequisites": [
    "Chemical potential of a gas.",
    "Vibration in a sum over levels."
  ],
  "concepts": [
    "vapor-pressure",
    "chemical-equilibrium-of-matter"
  ],
  "labs": [
    "atoms-choosing-between-two-boxes"
  ],
  "checks": {
    "balance": [
      {
        "id": "p-eighty",
        "label": "Vapor pressure at 80 K (kPa) · Absolute tolerance 0.8",
        "target": 46.8,
        "abs_tol": 0.8,
        "rel_tol": 0,
        "feedback": "Use the mass 6.634e−26 kg, ν = 1.29e12 1/s and u₀/k = 1026 K."
      }
    ],
    "ask": [
      {
        "id": "heat",
        "label": "Heat of sublimation at 80 K (kJ/mol) · Absolute tolerance 0.05",
        "target": 8.2,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Differentiate ln P with respect to 1/T. The factor in front adds −T/2."
      }
    ]
  }
}
---

**A textbook gives you:** the Clapeyron equation. If you measure the heat of sublimation, you can calculate how the vapor pressure *changes*. For the pressure itself you need another measurement.

You will calculate the pressure itself. You need the mass of an argon atom, how firmly its neighbors hold it, and how fast it rattles between them.

## [guess] Guess first

An atom of a crystal has a comfortable place. Leaving costs about thirteen times $k_BT$ at $80\,\mathrm K$. Why does any atom ever leave?

### Solution

The weight for leaving is $e^{-13}$, a few in a million. But outside about a million states wait for each atom, as you can count with the method of an earlier stop. Low energy inside, many states outside: vapor pressure is where the two are in balance.

## [list] Two lists

*Outside* is an ideal gas. *Inside* each atom sits at its own site, bound by the energy $u_0$, and rattles in three directions with the frequency $\nu$. For $k_BT$ above $h\nu$ the sum of one vibration is about $k_BT/h\nu$. Write the sum $q_s$ for one atom inside. Do you need a factor $N!$ here?

### Solution

$$
q_s=e^{u_0/k_BT}\left(\frac{k_BT}{h\nu}\right)^3 .
$$

No $N!$. The sites have addresses. "The atom at site 7" is a fair name even if the atoms are twins.

## [balance] Set them equal

Atoms may pass between crystal and gas. In balance neither side offers a better place: $\mu$ is equal. For the crystal $\mu=-k_BT\ln q_s$, and for the gas $\mu=-k_BT\ln\dfrac{k_BT}{P\Lambda^3}$ with $\Lambda=h/\sqrt{2\pi mk_BT}$. Find $P$. Something surprising cancels.

Then evaluate it at $80\,\mathrm K$. For argon $m=6.634\times10^{-26}\,\mathrm{kg}$. From the force between two argon atoms we calculated $u_0/k_B=1026\,\mathrm K$ and $\nu=1.29\times10^{12}\,\mathrm{s^{-1}}$ for an atom among its neighbors.

### Solution

States for each atom are equal on both sides, $q_s=k_BT/P\Lambda^3$, so

$$
P=\frac{k_BT}{\Lambda^3q_s}=\frac{(2\pi m)^{3/2}\,\nu^3}{\sqrt{k_BT}}\;e^{-u_0/k_BT}.
$$

Planck's constant is gone. The size of a quantum cell is a matter of counting on both sides, and it drops out.

At $80\,\mathrm K$: $1.74\times10^{10}\,\mathrm{Pa}\times e^{-12.8}=46.8\,\mathrm{kPa}$.

## [ask] Ask for the heat

From $\Delta h=-R\,\dfrac{d\ln P}{d(1/T)}$ find the heat of sublimation at $80\,\mathrm K$.

### Solution

$\ln P$ contains $-u_0/k_BT-\tfrac12\ln T$. So $\Delta h=R\,(1026-\tfrac12\times80)=8.20\,\mathrm{kJ/mol}$.

Read the parts. The atom pays $u_0$. As a gas it carries $\tfrac52k_BT$ with the work of making room, and it leaves $3k_BT$ of rattling behind. The difference is $-\tfrac12k_BT$. The Clapeyron equation was inside the sum.

## [test] Test it

A [reference equation for argon](https://srd.nist.gov/jpcrdreprint/1.556037.pdf) that was fitted to many measurements gives these pressures over the solid.

| $T$ (K) | Predicted (Pa) | Measured (Pa) |
|---|---|---|
| 50 | 26.9 | 29.4 |
| 60 | 752 | 737 |
| 70 | 8010 | 7260 |
| 80 | 46800 | 40100 |

Judge the result. How far off is it, and over which range? How would an error of $1$ percent in $u_0$ change the pressure at $80\,\mathrm K$?

### Solution

The pressure grows more than a thousandfold, and the prediction stays within $17$ percent. No vapor pressure went in.

One percent of $u_0$ is $10\,\mathrm K$. It changes $\ln P$ by $0.13$ and the pressure by $13$ percent. So the agreement is as good as you can hope for. The exponential makes vapor pressure a harsh judge of energies.

Do not look too closely, though. We let the atoms rattle independently, we used $k_BT/h\nu$ although $h\nu/k_B$ is $62\,\mathrm K$, and we ignored that a warm crystal expands. These errors are each of the size of the difference, and some cancel.

## [close] Say it with everything closed

Explain why a kettle boils at a sharp temperature by the balance of a low energy against many states. Then predict: a heavier isotope of argon has the same $u_0$ and a slower $\nu\propto m^{-1/2}$. What does our formula say about its vapor pressure?

### Solution

$m^{3/2}\nu^3$ does not change at all. The formula predicts the same pressure. Careful measurements find a small difference between isotopes. It is a sign that the levels of the vibration are not quite closely spaced, and it is one of the few places where Planck's constant shows in a bottle.

**What is still missing.** The crystal is a crowd of sites that fill together. What does a single site do?
