---
{
  "title": "Which state will you find?",
  "description": "Use free energy and stability to decide what a cold fluid does, and what it may do instead.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Phase equilibrium",
  "objectives": [
    "Choose between roots of an equation of state.",
    "Distinguish stable, metastable, and unstable states."
  ],
  "prerequisites": [
    "The common tangent and the limit of stability."
  ],
  "concepts": [
    "why-a-fluid-splits-in-two",
    "metastability"
  ],
  "labs": [
    "splitting-a-fluid"
  ],
  "checks": {
    "amount": [
      {
        "id": "volume-share",
        "label": "Volume filled by liquid (percent) · Absolute tolerance 1.0",
        "target": 40.4,
        "abs_tol": 1.0,
        "rel_tol": 0,
        "feedback": "Use the lever rule for densities."
      }
    ]
  }
}
---

A van der Waals fluid is held at $T/T_c=0.90$. Its coexisting densities are $\rho_g=0.426\rho_c$ and $\rho_l=1.657\rho_c$, and it is unstable between $0.654\rho_c$ and $1.392\rho_c$.

## [classify] Classify three states

For each overall density decide whether a uniform fluid is stable, metastable, or unstable: $0.30\rho_c$, $0.50\rho_c$, and $1.00\rho_c$. Describe what an observer would see in each case.

### Solution

At $0.30\rho_c$ the vapor is stable and nothing happens. At $0.50\rho_c$ a uniform vapor is metastable. It may stay clear for a long time and then form droplets, especially if there is dust. At $1.00\rho_c$ a uniform fluid is unstable and separates everywhere at once without waiting for a droplet.

## [amount] How much liquid?

The overall density is $0.923\rho_c$. What fraction of the volume is liquid at equilibrium?

### Hint: Balance the molecules

$\rho=(1-\phi)\rho_g+\phi\rho_l$.

### Solution

$\phi=(0.923-0.426)/(1.657-0.426)=0.404$. The liquid fills $40$ percent of the volume and holds $0.404\times1.657/0.923=73$ percent of the molecules.

## [judge] Judge a computer result

A program reports that a fluid at this temperature and at $P=0.70P_c$ is a vapor with $\rho=0.50\rho_c$. The coexistence pressure is $0.647P_c$. What do you say?

### Solution

The pressure is above coexistence, so the liquid has the lower fugacity and is the stable state. The program returned the gas-like root, which is metastable here. Compare the fugacities of the two roots before trusting the output. The vapor could exist for a while in an experiment, but a design should not count on it.
