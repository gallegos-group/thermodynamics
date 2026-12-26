---
{
  "title": "Rods in a short corridor",
  "description": "Solve a confined fluid exactly by hand and find an attraction between walls that comes from entropy alone.",
  "format": "problem",
  "level": "advanced",
  "audience": "shared",
  "topic": "Surfaces and confinement",
  "objectives": [
    "Evaluate a grand partition function with few terms.",
    "Explain a force between walls by crowding."
  ],
  "prerequisites": ["Hard rods between walls."],
  "concepts": ["layering-at-a-wall"],
  "labs": ["a-crowd-in-a-corridor"],
  "checks": {
    "two": [
      {
        "id": "wall-density",
        "label": "Density at the wall for a corridor of length 2 · Absolute tolerance 0.005",
        "target": 0.7311,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Use z = e and Ξ(2) = 1 + z. The two free pieces are shorter than one rod."
      }
    ],
    "three": [
      {
        "id": "middle",
        "label": "Density in the middle of a corridor of length 3 · Absolute tolerance 0.005",
        "target": 0.2683,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Ξ(3) = 1 + 2z + z²/2. A rod in the middle leaves a free length of one on each side, with Ξ(1) = 1."
      }
    ]
  }
}
---

Rods of length one move on a line. A reservoir has the density $\rho=\tfrac12$, so half of its length is covered. Its pressure is $P/(k_BT)=\rho/(1-\rho)=1$, and its activity is $z=e^{1}\cdot1=2.718$. The total weight of a corridor of length $\ell$ is

$$
\Xi(\ell)=1+z(\ell-1)+\tfrac12z^2(\ell-2)^2+\dots,
$$

where each term appears only if so many rods fit.

## [two] A corridor of length two

Find the density of rod centers in the corridor. Is it higher in the middle or at the walls?

### Solution

$\Xi(2)=1+z=3.718$. The term for two rods vanishes, because they would have no freedom. A rod at $x$ leaves two pieces shorter than one rod, each with weight $1$. So $\rho(x)=z/\Xi(2)=0.731$ for all allowed positions. The density is flat.

## [force] Push and pull

The density at the wall is the pressure on the wall over $k_BT$. The reservoir presses on the outside of the walls. Do the walls move together or apart?

### Solution

Inside the push is $0.731$ and outside it is $1$. The walls are pushed together. Nothing in this system attracts. The second rod does not fit well, so the corridor is less crowded than the reservoir.

## [three] A corridor of length three

Calculate the density in the middle and at the wall. Explain the pattern.

### Solution

$\Xi(3)=1+2z+z^2/2=10.13$. In the middle each side has a free length of one, $\Xi(1)=1$, so $\rho=z/\Xi(3)=0.268$. At the wall one side has length zero and the other length two, so $\rho=z\,\Xi(2)/\Xi(3)=0.998$. Two rods share the corridor, one near each wall. A single rod in the middle blocks both sides and is rarely found.

## [entropy] Where does the force come from?

All arrangements have the same energy. Write the force between the walls as a change of entropy, in words.

### Solution

When the walls come closer, the rods in the corridor lose arrangements, but the rods in the reservoir gain free length. If the reservoir gains more than the corridor loses, the total entropy rises, and the walls are drawn together.
