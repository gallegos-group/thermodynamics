---
{
  "title": "Argon entropy from its atomic mass",
  "description": "Calculate an absolute entropy from molecular data and connect it with heat-capacity calculations and a compression in a cylinder.",
  "format": "problem",
  "level": "intermediate",
  "audience": "undergraduate",
  "topic": "Gases and molecular states",
  "objectives": [
    "Calculate an absolute entropy from state counting.",
    "Verify an entropy change with heat capacity and use constant entropy to predict a compression."
  ],
  "prerequisites": [
    "Sackur–Tetrode equation, ideal-gas heat capacities, and the first law."
  ],
  "concepts": [
    "sackur-tetrode-entropy",
    "gas-of-particles"
  ],
  "labs": [
    "translational-states-and-entropy"
  ],
  "checks": {
    "absolute": [
      {
        "id": "entropy",
        "label": "Molar entropy at 600 K and 5 bar (J/(mol K)) · Absolute tolerance 0.05",
        "target": 156.0,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Recalculate both the thermal wavelength and the volume per atom at the new state."
      }
    ],
    "change": [
      {
        "id": "delta",
        "label": "Molar entropy change from the reference state (J/(mol K)) · Absolute tolerance 0.01",
        "target": 1.155,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Heating raises the entropy and compression lowers it."
      }
    ],
    "compress": [
      {
        "id": "temperature",
        "label": "Final temperature after reversible adiabatic compression (K) · Absolute tolerance 0.3",
        "target": 567.6,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Hold the number of accessible states per atom constant."
      },
      {
        "id": "work",
        "label": "Work on the gas (kJ/mol) · Absolute tolerance 0.005",
        "target": 3.36,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "The gas is a closed system with no heat transfer."
      }
    ]
  }
}
---

Argon has atomic mass $39.948\,\mathrm u$. Treat it as a monatomic ideal gas. Its molar entropy at the reference state of $298.15\,\mathrm K$ and $1\,\mathrm{bar}$ is $154.846\,\mathrm{J/(mol\,K)}$. Use $R=8.31446\,\mathrm{J/(mol\,K)}$. Work and heat are positive into the gas.

## [absolute] Calculate the entropy directly

Use the Sackur–Tetrode equation to find the molar entropy at $600\,\mathrm K$ and $5\,\mathrm{bar}$ without using the reference value.

### Hint: Find the number of accessible states

Calculate $\Lambda$ and $V/N=k_BT/P$, then form $V/(N\Lambda^3)$.

### Solution

At $600\,\mathrm K$, $\Lambda=1.1277\times10^{-11}\,\mathrm m$. The volume per atom is $k_BT/P=1.6568\times10^{-26}\,\mathrm{m^3}$. The number of accessible states per atom is $1.1554\times10^7$, with natural logarithm $16.263$. Therefore $S=R(16.263+2.5)=156.00\,\mathrm{J/(mol\,K)}$.

## [change] Check with heat capacity

Calculate the entropy change from the reference state using $C_P=\tfrac52R$ and the ideal-gas law. Compare with the difference between the absolute entropies. Why does Planck's constant not appear?

### Hint: Split the path

Heat at constant pressure, then compress at constant temperature.

### Solution

$\Delta S=\tfrac52R\ln(600/298.15)-R\ln5=14.536-13.382=1.155\,\mathrm{J/(mol\,K)}$. The absolute values, $156.0005$ and $154.8457\,\mathrm{J/(mol\,K)}$, differ by the same amount. The constant $h$ adds the same amount, $-3R\ln h$, to every molar entropy of the gas, so it cancels from every difference. Tables that list only differences can choose any reference state.

## [compress] Compress without changing the entropy

One mole of argon in a closed cylinder starts at the reference state and is compressed reversibly and adiabatically to $5\,\mathrm{bar}$. Find the final temperature and the work. Then state whether an irreversible adiabatic compression to $5\,\mathrm{bar}$ would end hotter or colder.

### Hint: Keep the number of states fixed

At constant entropy, $V/(N\Lambda^3)\propto T^{5/2}/P$ is constant.

### Solution

$T_2=298.15\,\mathrm K\cdot5^{2/5}=567.6\,\mathrm K$. With $Q=0$, the work equals $\Delta U=\tfrac32R(T_2-T_1)=3.36\,\mathrm{kJ/mol}$. An irreversible adiabatic compression generates entropy. At the same final pressure, a larger entropy requires a higher temperature, so the gas ends hotter and the work is larger. This is the work for a closed cylinder. A steady-flow compressor also needs flow work, which calls for an open-system balance.
