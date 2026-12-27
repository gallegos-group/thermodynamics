---
{
  "title": "Boil argon without argon",
  "description": "Find a vapor pressure and a heat of boiling from invented molecules, and decide what a disagreement with the real substance means.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Molecular simulation",
  "objectives": [
    "Find coexistence from equal pressure and equal chemical potential.",
    "Convert reduced units to kelvin and bar.",
    "Separate an error of the molecule from an error of the calculation."
  ],
  "prerequisites": [
    "Chemical potential and phase coexistence.",
    "The Clapeyron equation."
  ],
  "concepts": [
    "simulated-coexistence",
    "test-particle-insertion"
  ],
  "labs": [
    "where-two-phases-agree",
    "your-own-liquid"
  ],
  "checks": {
    "convert": [
      {
        "id": "vapor-pressure",
        "label": "Vapor pressure at kT = ε, for argon (bar) · Absolute tolerance 0.4",
        "target": 10.4,
        "abs_tol": 0.4,
        "rel_tol": 0,
        "feedback": "One unit of pressure, ε/σ³, is 419 bar."
      }
    ],
    "heat": [
      {
        "id": "heat-of-boiling",
        "label": "Heat of vaporization at 119.8 K (kJ/mol) · Absolute tolerance 0.25",
        "target": 5.5,
        "abs_tol": 0.25,
        "rel_tol": 0,
        "feedback": "Use ΔH = T ΔV dP/dT and keep the volume of the vapor from the table."
      }
    ]
  }
}
---

Somebody gives you the energy between two molecules, the Lennard-Jones curve with $\varepsilon/k_B=119.8\,\mathrm K$ and $\sigma=3.405\,\text{Å}$. You have no argon and no laboratory. At what pressure does it boil?

## [guess] What will you get?

Say what you expect when you compare with measured argon: agreement within one percent, ten percent, or a factor of two? In which direction could it be wrong?

{{notebook:guess|My guess, and my reason}}

### Solution

The curve is a rough picture of real argon atoms, but its two constants were chosen so that bulk argon comes out well. So a factor of two would be a surprise, and one percent would be one too.

## [find] Find the pair

Choose $k_BT=1.0\,\varepsilon$. Move the two densities until both the pressures and the prices agree. Do not press *Show the answer* before you have tried.

{{experiment:where-two-phases-agree}}

### Hint: Use one slider for each condition

A liquid is stiff, so a small change of its density changes the pressure very much and the price only a little. Use the liquid slider to match the pressure and the vapor slider to match the price. Then repeat.

### Solution

The vapor has $\rho\sigma^3=0.0293$ and the liquid $0.702$. Both have the pressure $P\sigma^3/\varepsilon=0.0248$. The liquid is $24$ times as dense.

## [convert] From units of the molecule to bar

The unit of temperature is $\varepsilon/k_B$, and the unit of pressure is $\varepsilon/\sigma^3$. Calculate the unit of pressure in bar. Which temperature and which vapor pressure did you find?

### Solution

$\varepsilon=119.8\times1.381\times10^{-23}=1.654\times10^{-21}\,\mathrm J$ and $\sigma^3=3.948\times10^{-29}\,\mathrm{m^3}$. The ratio is $4.19\times10^7\,\mathrm{Pa}=419\,\mathrm{bar}$. So $T=119.8\,\mathrm K$ and $P=0.0248\times419=10.4\,\mathrm{bar}$.

## [compare] Bring in the real argon

A reference equation based on measurements gives this for argon.

| $T$ (K) | $k_BT/\varepsilon$ | Argon (bar) | Simulated (bar) |
|---:|---:|---:|---:|
| $107.8$ | $0.9$ | $5.75$ | $4.7$ |
| $119.8$ | $1.0$ | $12.0$ | $10.4$ |
| $131.8$ | $1.1$ | $22.0$ | $19.0$ |

The simulated pressure is too low by $14$ to $18$ percent. List the possible causes, and sort them into two groups: errors of the *calculation* and errors of the *molecule*. How can you decide between the groups?

### Hint: Somebody else has done the calculation

The experiment also shows published results for the same molecules.

### Solution

Calculation: too few visitors, a small box, the cut at three diameters, a mistake in the program. Molecule: a wrong shape of the curve, wrong constants, no effect of a third atom on a pair.

The published simulation used other programs and much longer runs, and found $0.02496$ at $k_BT=\varepsilon$. Ours is one percent lower. So the calculation cannot explain $14$ percent. **The molecule is to blame.** Without a second calculation you could not have said that.

## [heat] The heat of boiling

Use the pressures at $k_BT=0.9$ and $1.1\,\varepsilon$ from the table under the experiment to find the slope $dP/dT$ at $119.8\,\mathrm K$. Then calculate the heat of vaporization. Do not treat the vapor as ideal.

### Hint: Curved line

$P$ rises steeply, but $\ln P$ against $1/T$ is nearly straight. Take the slope of $\ln P$ first.

### Solution

The pressures are $0.0112$ and $0.0454$. Between them $\ln P$ rises by $1.40$, and $\varepsilon/k_BT$ falls from $1.111$ to $0.909$, by $0.202$. So $d\ln P/d(1/T)=-6.93\,\varepsilon/k_B$.

The Clapeyron equation gives $\Delta H=T\,\Delta V\,dP/dT=6.93\,\varepsilon\times\dfrac{P\,\Delta V}{k_BT}$. For the vapor $PV/k_BT=0.0248/0.0293=0.846$. The liquid takes away the part $0.0293/0.702=4\%$. So $\Delta H=6.93\times0.846\times0.958=5.62\,\varepsilon$ for each molecule, and $5.62\times0.996=5.6\,\mathrm{kJ/mol}$.

Argon has $5.1\,\mathrm{kJ/mol}$ at this temperature. The invented atoms hold together a little too well, which agrees with the vapor pressure that was too low. Two disagreements with one cause are better than two separate mysteries.

## [attack] Can you save the molecule?

You may change $\varepsilon$ but not the shape of the curve. The critical temperature of Lennard-Jones molecules is about $1.31\,\varepsilon/k_B$, and that of argon is $150.7\,\mathrm K$. Which $\varepsilon$ would match it? What does this do to the vapor pressure at $119.8\,\mathrm K$, higher or lower? Would you accept the new molecule?

{{notebook:attack|My verdict on the new molecule}}

### Solution

$\varepsilon/k_B=150.7/1.31=115\,\mathrm K$. The molecules hold less tightly, so the vapor pressure rises, toward the measured value. That is an improvement for boiling. But the constant $119.8\,\mathrm K$ was chosen for other properties, and those now get worse.

One molecule needs a different $\varepsilon$ for each job. This is a sign that the *shape* of the energy is wrong, or that energies of pairs do not simply add. For real argon both are known to be true.

## [close] Close everything

Close the page. Explain how a pressure at which something boils can be found without any boiling, and why you needed a second simulation before you could blame the molecule. Then predict: for neon, a lighter atom, the same recipe works worse at low temperature. Which assumption fails?

### Solution

Two separate boxes agree in temperature, pressure, and price. At that point neither the boundary nor the molecules would move if the boxes were joined. The second simulation showed that the calculation was sound.

For a light atom at low temperature the position is blurred. The simulation treats atoms as points with exact positions, and for neon near its boiling point this begins to fail. For helium it fails completely.
