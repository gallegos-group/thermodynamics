---
{
  "title": "One balance, many machines",
  "description": "Apply the two flow balances to five machines and find what is left of each.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Flow, power, and separation",
  "objectives": [
    "Simplify the flow balances for a given machine.",
    "Use a property table with quality."
  ],
  "prerequisites": [
    "Enthalpy, entropy, and phase equilibrium."
  ],
  "concepts": [
    "flow-energy-balance",
    "steam-tables"
  ],
  "labs": [
    "steam-power-cycle",
    "gas-through-a-nozzle"
  ],
  "checks": {
    "condenser": [
      {
        "id": "heat",
        "label": "Heat removed (kJ/kg) · Absolute tolerance 5",
        "target": 2090,
        "abs_tol": 5,
        "rel_tol": 0,
        "feedback": "Average the vapor and liquid enthalpies with the quality, then subtract the liquid."
      }
    ],
    "valve": [
      {
        "id": "quality",
        "label": "Vapor share after the valve · Absolute tolerance 0.005",
        "target": 0.192,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "The enthalpy before equals the enthalpy after. Solve for the quality at the lower pressure."
      }
    ]
  }
}
---

Work through the machines in order. For each one, first cross out the terms that vanish and say why in one sentence. Use the table in the article: at $45\,^\circ\mathrm C$ $h=188$ and $2582\,\mathrm{kJ/kg}$, at $100\,^\circ\mathrm C$ $419$ and $2676$, and at $200\,^\circ\mathrm C$ $852$ and $2792$.

## [cross] Cross out first

Which terms of the energy balance remain for a valve, a condenser, a nozzle, and a pump?

### Solution

Valve: only enthalpy, $h_{\rm in}=h_{\rm out}$. Condenser: heat and enthalpy. Nozzle: enthalpy and kinetic energy. Pump: shaft work and enthalpy. Height is negligible in all of them.

## [condenser] A condenser

Steam with quality $0.873$ enters at $45\,^\circ\mathrm C$ and leaves as saturated liquid. How much heat is removed per kilogram?

### Solution

$h_{\rm in}=188+0.873(2582-188)=2278$. The heat removed is $2278-188=2090\,\mathrm{kJ/kg}$.

## [valve] A steam trap

Saturated liquid at $200\,^\circ\mathrm C$ passes a valve to the pressure at which water boils at $100\,^\circ\mathrm C$. No heat enters. Which share becomes steam?

### Hint: Where does the energy for evaporation come from?

The liquid cools from $200$ to $100\,^\circ\mathrm C$.

### Solution

$852=419+q\,(2676-419)$, so $q=433/2257=0.19$.

## [entropy] Who is irreversible?

Without numbers: in which of the four machines *must* entropy be created, and in which could it be avoided in principle?

### Solution

The valve must create entropy, because pressure falls without work. The condenser creates it only as far as steam and cooling water differ in temperature. A nozzle and a pump can approach zero.

## [invent] Build a chain

Connect four of the machines into a ring that does something useful. Name what enters and leaves the ring.

### Solution

Pump, boiler, turbine, and condenser give work from heat. Compressor, condenser, valve, and evaporator lift heat with work. In both rings only heat and work cross the outer boundary.
