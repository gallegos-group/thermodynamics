---
{
  "title": "Which states are physically accessible?",
  "description": "Count configurations and compare uniform probabilities before and after imposing a constraint.",
  "format": "problem",
  "level": "foundational",
  "audience": "shared",
  "topic": "Probability and statistical equilibrium",
  "objectives": [
    "Distinguish a configuration space, an energy shell, and a preparation-dependent accessible subset."
  ],
  "prerequisites": [
    "Counting binary strings and assigning probabilities on a finite set."
  ],
  "concepts": [
    "counting-and-fluctuations",
    "energy-and-statistical-equilibrium"
  ],
  "labs": [
    "microstate-explorer",
    "energy-constraints"
  ],
  "checks": {
    "shell": [
      {
        "id": "all-strings",
        "label": "Number of microstates (count)",
        "target": 16,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Each labeled unit has two possible states."
      },
      {
        "id": "energies",
        "label": "Number of distinct energies (count)",
        "target": 5,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Different strings can share the same excitation count."
      },
      {
        "id": "compatible",
        "label": "Number of energy-compatible states (count)",
        "target": 6,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Choose which two of the four labels are excited."
      }
    ],
    "pinned": [
      {
        "id": "accessible",
        "label": "Number of accessible states with unit 1 pinned (count)",
        "target": 3,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "One excitation is already assigned to unit 1."
      },
      {
        "id": "pinned-probability",
        "label": "Probability that unit 2 is excited with unit 1 pinned (decimal)",
        "target": 0.3333333333333333,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Count the accessible states with unit 2 excited and divide by the accessible count."
      },
      {
        "id": "unpinned-probability",
        "label": "Probability that unit 2 is excited in the unpinned shell (decimal)",
        "target": 0.5,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Use all compatible states at the given energy."
      }
    ]
  }
}
---

Four labeled units have states $s_i\in\{0,1\}$ and a common excitation gap $\epsilon>0$. Write configurations in label order, such as $1000$.

## [shell] Count the configuration space and energy shell

Count all microstates and distinct energy values. List the microstates compatible with an isolated energy of $2\epsilon$.

### Hint: Count labels, then totals

A microstate fixes every label. Energy depends only on the sum of the excitations.

### Solution

There are $2^4=16$ binary strings. The five energies are $0,\epsilon,2\epsilon,3\epsilon,4\epsilon$. The six compatible strings at $2\epsilon$ are $1100,1010,1001,0110,0101,0011$.

## [pinned] Compare accessible sets

Pin unit 1 excited and allow exchange among the other units with no additional restriction. List the accessible states. Assuming a uniform measure on that set, find the probability that unit 2 is excited. Compare with a uniform measure on the unpinned shell. Does the energy alone specify the probability law?

### Hint: Account for the pinned excitation

Count states with unit 2 excited as a fraction of the relevant set in each preparation.

### Solution

The pinned set contains $1100,1010,1001$. Unit 2 is excited in one of three, so the pinned probability is $1/3$. It is excited in three of six unpinned strings, giving $1/2$. For the pinned preparation every compatible but inaccessible state has zero probability. Energy and pinning specify constraints. Uniform weights require the separate assumption made here.
