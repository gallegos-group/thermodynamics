---
{
  "title": "Removing a wall between gases",
  "description": "Compare identical and different gases, count a two-atom case by hand, and find the least work needed to separate a mixture.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Explain why identical particles require a corrected count.",
    "Relate entropy of mixing to minimum separation work."
  ],
  "prerequisites": [
    "Binomial probabilities, the canonical partition function, and Helmholtz free energy."
  ],
  "concepts": [
    "indistinguishable-particles",
    "natural-variables-and-work"
  ],
  "labs": [
    "partition-and-indistinguishability"
  ],
  "checks": {
    "small": [
      {
        "id": "one",
        "label": "Entropy change for one identical atom on each side, divided by kB · Absolute tolerance 0.001",
        "target": 0.693147,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Find the probability that the two atoms occupy opposite sides."
      }
    ],
    "large": [
      {
        "id": "fifty",
        "label": "Entropy change for 50 identical atoms on each side, divided by kB · Absolute tolerance 0.01",
        "target": 2.53,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use the logarithm of the equal-split probability."
      }
    ],
    "mixing": [
      {
        "id": "entropy",
        "label": "Entropy change for two different gases (J/K) · Absolute tolerance 0.01",
        "target": 11.526,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Each gas doubles its volume."
      },
      {
        "id": "work",
        "label": "Least work for separation at 300 K (kJ) · Absolute tolerance 0.005",
        "target": 3.458,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Use the change in Helmholtz free energy at constant temperature and volume."
      }
    ]
  }
}
---

A rigid box is divided by a thin wall into two equal volumes at the same temperature. Each side holds $N$ atoms of a dilute monatomic gas. The box stays in contact with a reservoir at temperature $T$. The wall is removed and the gas reaches equilibrium.

## [small] Count two identical atoms

Let $N=1$ with the same gas on both sides. Use $Z=q^N/N!$ on each side to find the entropy change. Interpret the result by listing how the two atoms can be distributed between the halves.

### Hint: Double the states and correct the count

Before removal $Z=q\cdot q$. After removal each atom has $2q$ states and there are two identical atoms.

### Solution

After removal $Z=(2q)^2/2!=2q^2$, so $\Delta S/k_B=\ln2\approx0.693$. The mean energy has not changed. Before removal the split was fixed at one atom per side. Afterwards the splits left:right of $2:0$, $1:1$, and $0:2$ have probabilities $\tfrac14$, $\tfrac12$, and $\tfrac14$. The original split now has probability $\tfrac12$, and $\Delta S/k_B=-\ln\tfrac12$.

## [large] Increase the number of atoms

Derive $\Delta S/k_B=-\ln P_{2N}(N)$ for general $N$, where $P_{2N}(N)$ is the equal-split probability. Evaluate it for $N=50$ and compare with $\tfrac12\ln(\pi N)$. Explain why the entropy of a gas can still be called extensive.

### Hint: Recognize a binomial coefficient

$(2N)!/(N!)^2$ is the number of ways to choose which $N$ of $2N$ labeled atoms are on the left.

### Solution

$\Delta S/k_B=\ln\{[(2q)^{2N}/(2N)!]/[q^N/N!]^2\}=2N\ln2-\ln\binom{2N}{N}=-\ln[\binom{2N}{N}/2^{2N}]$. For $N=50$, $P_{100}(50)=0.0796$ and $\Delta S/k_B=2.531$. The estimate gives $2.528$. The change grows only as the logarithm of $N$ while the total entropy grows in proportion to $N$, so the change per atom tends to zero. Extensivity is a large-system property.

## [mixing] Separate two different gases

Now put one mole of argon on one side and one mole of neon on the other. Find the entropy change when the wall is removed. Then find the least work that restores the two pure gases to their original volumes at $T=300\,\mathrm K$. Use $R=8.31446\,\mathrm{J/(mol\,K)}$.

### Hint: Use the free energy

At fixed temperature the least work into the system equals $\Delta F$. Ideal gases keep the same energy at the same temperature.

### Solution

Argon atoms can never be exchanged with neon atoms, so each gas has its own factorial and simply doubles its volume. The change is $\Delta S=2R\ln2=11.53\,\mathrm{J/K}$. Separation reverses it. With $\Delta U=0$, the least work is $\Delta F=T(2R\ln2)=3.46\,\mathrm{kJ}$. Real separations need more because of irreversibility. The same minimum-work calculation applies to capturing carbon dioxide from a gas stream, with unequal amounts and with pressure and flow included.
