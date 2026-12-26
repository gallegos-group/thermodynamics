---
{
  "title": "How small is small enough?",
  "description": "Decide when an approximation can be trusted before using it.",
  "format": "problem",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Gases and molecular states",
  "objectives": [
    "Estimate the error of a first-order approximation.",
    "Decide when a sum may be treated as an integral."
  ],
  "prerequisites": [
    "Elementary calculus."
  ],
  "concepts": [
    "mathematics-for-many-particles"
  ],
  "labs": [
    "from-a-sum-to-an-integral"
  ],
  "checks": {
    "tangent": [
      {
        "id": "limit",
        "label": "Largest x for a one percent error · Absolute tolerance 0.02",
        "target": 0.15,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "The first neglected term is about x squared over two."
      }
    ]
  }
}
---

Approximations in later articles are useful only when you know how far to trust them.

## [tangent] Trust a tangent line

You replace $e^x$ by $1+x$. Roughly how large can $x$ be before the error reaches one percent? Estimate it from the first neglected term.

### Solution

The next term is $x^2/2$. Setting $x^2/2\approx0.01$ gives $x\approx0.14$. Dividing by $e^x$ to get the relative error allows a little more, about $0.15$.

## [many] Many small effects

A machine has $10^6$ parts, and each has a chance of $10^{-6}$ of failing today. A colleague says that the chance of any failure is negligible because each chance is. Respond.

### Hint: Multiply the chances of success

$(1-10^{-6})^{10^6}$ is a tiny effect repeated many times.

### Solution

The chance that nothing fails is close to $e^{-1}=0.37$, so a failure today is more likely than not. Something tiny can matter when it is repeated enough times. A gas behaves the same way. Each pair of molecules hardly changes anything, and the enormous number of pairs changes the pressure.

## [replace] Sum or integral?

For each case decide whether a sum over levels can be replaced by an integral at $300\,\mathrm K$, and say why. (a) Rotation of nitrogen, with a first step of $6\,\mathrm K$. (b) Vibration of nitrogen, with a first step of $3350\,\mathrm K$. (c) Motion of argon in a one-liter bottle.

### Solution

(a) Yes. The steps are small compared with the temperature, so many neighboring levels have similar weight. (b) No. Almost all the weight is in the lowest level. (c) Yes, with an error far too small to measure. The steps are many orders of magnitude below $300\,\mathrm K$.
