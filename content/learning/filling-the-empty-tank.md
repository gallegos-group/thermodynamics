---
{
  "title": "The tank that heats itself",
  "description": "A thought experiment about pushing, disorder, and what a gas remembers.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Flow, power, and separation",
  "objectives": [
    "Distinguish internal energy from enthalpy.",
    "Use a balance that changes in time."
  ],
  "prerequisites": [
    "Flow balances."
  ],
  "concepts": [
    "flow-energy-balance"
  ],
  "labs": [
    "gas-through-a-nozzle"
  ],
  "checks": {
    "number": [
      {
        "id": "temperature",
        "label": "Final temperature (K) · Absolute tolerance 2",
        "target": 420,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "All gas inside entered with its enthalpy. Set the final internal energy equal to it."
      }
    ]
  }
}
---

An insulated tank is completely empty. Outside is air at $300\,\mathrm K$ and $1\,\mathrm{bar}$. You open a small valve. Air rushes in until the pressures are equal, and you close the valve.

## [guess] Commit to a guess

Is the air inside colder, equal, or warmer than outside? Write down a reason before you continue.

### Solution

Many expect cooling, because the gas expands into a vacuum. Some expect no change, because an ideal gas that expands freely keeps its temperature. Both pictures leave out the atmosphere, which keeps pushing.

## [follow] Follow one parcel

Imagine the air that will finally be in the tank, enclosed by a thin movable skin while it is still outside. What does the atmosphere do to this skin while the parcel is drawn in?

### Solution

It pushes with the constant pressure $P$ and sweeps the whole outside volume $V_{\rm out}$ of the parcel. It does work $PV_{\rm out}=nRT_{\rm out}$ on the parcel.

## [number] Put in the number

Where can this work go? Calculate the final temperature for $C_V=\tfrac52R$.

### Solution

The tank is rigid and insulated, so all work stays as internal energy: $nC_V(T-T_{\rm out})=nRT_{\rm out}$. Thus $T=T_{\rm out}(1+R/C_V)=1.4\times300=420\,\mathrm K$.

## [change] Change the story

Predict the direction in each case: (a) the gas is helium; (b) the tank already holds air at $0.5\,\mathrm{bar}$ and $300\,\mathrm K$; (c) the tank has thin metal walls.

### Solution

(a) Hotter, $500\,\mathrm K$. A helium atom has fewer ways to store the work. (b) Less warming, because the old gas is only compressed from half the pressure. (c) The metal takes up almost all of the energy, and you notice nothing. This is why the effect surprises people.

## [second] Is entropy created?

The gas was pushed by the atmosphere and nothing was wasted, so it seems. Is the process reversible?

### Solution

No. Could you get the air to leave and restore the vacuum without help? The gas made a fast jet at the valve, and the jet died in the tank. A small turbine at the valve could have delivered work.
