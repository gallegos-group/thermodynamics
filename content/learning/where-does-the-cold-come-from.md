---
{
  "title": "Where does the cold come from?",
  "description": "Explain and estimate the temperature change of a gas in a valve and in a free expansion.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Real gases and equations of state",
  "objectives": [
    "Trace the energy that cools an expanding gas.",
    "Decide which gases can be cooled by a valve."
  ],
  "prerequisites": [
    "Residual energy and the enthalpy balance for a valve."
  ],
  "concepts": [
    "energy-entropy-and-fugacity-of-real-fluids"
  ],
  "labs": [
    "throttling-a-real-gas"
  ],
  "checks": {
    "free": [
      {
        "id": "cooling",
        "label": "Temperature drop in the free expansion (K) · Absolute tolerance 0.2",
        "target": 5.5,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Divide the change in attractive energy by the heat capacity at constant volume."
      }
    ]
  }
}
---

One mole of argon at $300\,\mathrm K$ has a van der Waals constant $a=0.136\,\mathrm{J\,m^3/mol^2}$ and $C_V=12.47\,\mathrm{J/(mol\,K)}$.

## [trace] Follow the energy

Argon expands into a vacuum inside an insulated rigid container. No heat or work crosses the boundary. Describe in words where energy is stored before and after. Does the temperature change?

### Solution

The total energy is constant. Before the expansion the atoms are close and their attractive energy is more negative. Afterward they are farther apart and that energy is closer to zero. The increase is taken from the motion of the atoms, so the temperature falls.

## [free] Estimate the cooling

The gas expands from $1.0$ to $2.0\,\mathrm{L/mol}$. Estimate the temperature drop.

### Hint: Balance two energies

$C_V\,\Delta T=a(1/v_2-1/v_1)$.

### Solution

$a(1/v_1-1/v_2)=0.136\times(1000-500)=68\,\mathrm{J/mol}$. The drop is $68/12.47=5.5\,\mathrm K$. It is small because the atoms were already several diameters apart.

## [choose] Choose a gas

You want to cool a gas by passing it through a valve, starting at $300\,\mathrm K$. Rank helium, argon, and carbon dioxide by how well this works. Then say what you would do first if you had to use helium.

### Hint: Compare attraction with thermal energy

Critical temperatures are about $5$, $151$, and $304\,\mathrm K$.

### Solution

Carbon dioxide works best, then argon. Helium warms slightly, because its attraction is negligible at $300\,\mathrm K$ and relieving the crowding releases energy. To use helium, first cool it well below its inversion temperature, which is a few tens of kelvins, for example with liquid hydrogen or an expansion engine. Its weak attraction then matters.
