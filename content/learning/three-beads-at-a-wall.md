---
{
  "title": "Three beads at a wall",
  "description": "Count the shapes that a short chain loses at a wall, and confirm a rule that holds for every chain.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Surfaces and confinement",
  "objectives": [
    "Count chain shapes next to a wall.",
    "Connect a density at a wall with pressure."
  ],
  "prerequisites": [
    "The contact theorem.",
    "Chains of tangent beads."
  ],
  "concepts": [
    "chains-at-walls"
  ],
  "labs": [
    "chains-at-a-wall"
  ],
  "checks": {
    "middle": [
      {
        "id": "middle-bead",
        "label": "Share for the middle bead at the wall · Absolute tolerance 0.005",
        "target": 0.25,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Each of the two neighbors keeps half of its directions."
      }
    ],
    "end": [
      {
        "id": "end-bead",
        "label": "Share for an end bead at the wall · Absolute tolerance 0.005",
        "target": 0.375,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Average the freedom of the third bead over the allowed heights of the second."
      }
    ],
    "average": [
      {
        "id": "all-beads",
        "label": "Share for all beads together · Absolute tolerance 0.004",
        "target": 0.3333,
        "abs_tol": 0.004,
        "rel_tol": 0,
        "feedback": "There are two ends and one middle bead."
      }
    ]
  }
}
---

A very thin gas of flexible chains, each with three beads, touches a hard wall. The bond length is one. Heights are measured from the closest approach of a bead center. A bond in a random direction changes the height by any amount between $-1$ and $1$ with equal probability. Beads of the same chain may overlap in this problem.

## [guess] Guess first

Which bead is found at the wall more often, an end or the middle? By how much is the density of all beads lowered there?

### Solution

The ends come closer, because they have only one neighbor to place. Keep your number for the total and compare it at the end.

## [middle] The middle bead

The middle bead sits at the wall. Which share of all arrangements of its two neighbors is allowed?

### Solution

Each neighbor needs a positive height difference, which has the probability $\tfrac12$. Together it is $\tfrac14$.

## [end] An end bead

Now an end bead sits at the wall. Which share is allowed?

### Hint: Go step by step

If the second bead is at height $z$ below one, the third may go anywhere from $-z$ to $1$ relative to it.

### Solution

The second bead has a height $z$ between $0$ and $1$, which has a weight of $\tfrac12$. The third then has the share $(1+z)/2$. Averaged over $z$ this is $\tfrac34$. So the result is $\tfrac12\times\tfrac34=\tfrac38$.

## [average] All beads

Average over the three beads. Explain why the result had to be so simple.

### Solution

$(2\times\tfrac38+\tfrac14)/3=\tfrac13$. The density of beads at a wall is the pressure over $k_BT$. In a thin gas the pressure counts chains, and there are three times as many beads as chains. The individual shares depend on the shape of the chain. Their average cannot.

## [crowd] Now fill the box

Use the experiment with four beads. At which filled share do the beads at the wall become as frequent as far away? What has changed?

### Solution

Near $0.18$. The other chains gain room when one moves to the wall. This gain grows with the density and finally outweighs the shapes that the chain at the wall loses.

## [rival] A measurement

A colleague finds fewer polymer segments near a glass wall and concludes that glass repels the polymer. Suggest another explanation and an experiment that decides.

### Solution

A neutral wall also lowers the density, because of lost shapes. Raise the concentration. Depletion by lost shapes disappears in a crowded solution. A true repulsion between segments and glass would mostly remain. Or change the length of the chain: the thickness of the depleted layer grows with the size of the coil, but the range of a repulsion does not.
