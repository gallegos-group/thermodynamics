---
{
  "title": "Ghost ions",
  "description": "Find the voltage at which a classic theory begins to put ions inside each other.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Charges in solution",
  "objectives": [
    "Find the limit of a theory from its own prediction.",
    "Estimate the effect of ion size on a charged surface."
  ],
  "prerequisites": ["Boltzmann factors.", "The Poisson–Boltzmann equation."],
  "concepts": ["poisson-boltzmann", "crowded-double-layer"],
  "labs": ["ions-at-a-charged-wall"],
  "checks": {
    "packing": [
      {
        "id": "limit",
        "label": "Closest packing of ions with a spacing of 0.5 nm (mol/L) · Absolute tolerance 0.2",
        "target": 13.28,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "One ion per 0.125 nm³. One mole per liter is 0.602 per nm³."
      }
    ],
    "voltage": [
      {
        "id": "millivolts",
        "label": "Voltage at which point ions reach this limit in 0.01 mol/L salt (mV) · Absolute tolerance 3",
        "target": 184.8,
        "abs_tol": 3,
        "rel_tol": 0,
        "feedback": "Solve 0.01 e^y = 13.28 and multiply y by 25.69 mV."
      }
    ]
  }
}
---

An electrode stands in a salt solution of $0.01\,\mathrm{mol/L}$. The ions carry some water with them and cannot come closer to each other than about $0.5\,\mathrm{nm}$.

## [packing] How many fit?

Find the concentration at which the ions fill a simple cubic lattice with this spacing.

### Solution

One ion per $0.5^3=0.125\,\mathrm{nm^3}$, or $8$ per nm³. Divide by $0.602$ to get $13.3\,\mathrm{mol/L}$.

## [voltage] Where does the theory break?

At which voltage does the theory of Gouy and Chapman predict this concentration at the wall?

### Solution

$e^{y}=13.28/0.01=1328$, so $y=7.19$ and the voltage is $185\,\mathrm{mV}$. A single battery cell has more than a thousand.

## [salt] More salt, or less?

Repeat the thought for $1\,\mathrm{mol/L}$, without a calculator. Is the theory safer or in greater danger?

### Solution

In greater danger. The start is a hundred times higher, so the limit is reached after a smaller factor: $e^y=13$, at about $66\,\mathrm{mV}$. The voltage falls by $\ln100=4.6$ units of $25.7\,\mathrm{mV}$.

## [thick] After the wall is covered

Suppose the wall carries $80\,\mathrm{\mu C/cm^2}$, which is $5$ elementary charges per nm². How thick is the layer of densely packed counterions that balances it?

### Solution

The layer holds $8$ ions per nm³. For $5$ per nm² it must be $0.6\,\mathrm{nm}$ thick, a little more than one layer of ions. More charge makes it thicker. The average distance between the charge on the wall and its counterions grows, so the capacitance falls.
