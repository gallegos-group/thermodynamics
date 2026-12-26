---
{
  "title": "A chain that keeps its protons",
  "description": "Give one acid group a neighbor, then a whole chain of them, and test a simple picture against measured acids.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Reactions and binding",
  "objectives": [
    "Describe an acid group with two states and an acid pair with four.",
    "Read the repulsion of two charges from two measured constants.",
    "Say what a model of next neighbors leaves out."
  ],
  "prerequisites": [
    "The Boltzmann weight.",
    "The meaning of pH as a logarithm."
  ],
  "concepts": [
    "weak-acid"
  ],
  "labs": [
    "a-chain-of-acids"
  ],
  "checks": {
    "single": [
      {
        "id": "charged-share",
        "label": "Charged share one pH unit above pK (%) · Absolute tolerance 0.5",
        "target": 90.9,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "The two weights are 1 and 10."
      }
    ],
    "pair": [
      {
        "id": "gap-without-repulsion",
        "label": "Gap between the two constants without repulsion (pH units) · Absolute tolerance 0.01",
        "target": 0.602,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "One constant is 2K and the other K/2. Take the logarithm of their ratio."
      }
    ],
    "measure": [
      {
        "id": "glutaric-cost",
        "label": "Cost of the neighbor in glutaric acid (units of kT) · Absolute tolerance 0.05",
        "target": 1.10,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Subtract 0.60 from the measured gap and multiply by ln 10 = 2.303."
      }
    ],
    "chain": [
      {
        "id": "half-charged-chain",
        "label": "pH at which the chain is half charged · Absolute tolerance 0.05",
        "target": 5.12,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Start from 4.64 for a group alone. How many neighbors does a group in a chain have, and how many of them are charged?"
      }
    ]
  }
}
---

A strong acid gives all its protons away. A *weak* acid holds on to some of them. Now tie thousands of weak acid groups to one chain. This is a **weak polymer**, and the absorbing powder in a diaper is made of a relative of it. Does each group still behave as if it were alone?

You need two tools: the weight $e^{-E/k_BT}$, and a short list of states.

## [guess] Guess first

A single acid group is half charged at pH $4.6$. Many such groups sit on a chain, each next to another. At pH $4.6$, is the chain more than half charged, half charged, or less? Give a reason that mentions the charges.

### Solution

Keep your guess. You will test it with two groups before you try a thousand.

## [single] One group, two states

A group is either neutral, with its proton, or charged, without it. Give the neutral state the weight $1$. The water decides the weight of the charged state: each unit of pH makes free protons ten times rarer, so it makes the charged state ten times more likely. At pH $=$ p$K$ both weights are equal. So the charged state has the weight

$$
y=10^{\,{\rm pH}-{\rm p}K}.
$$

Which share of the groups is charged one unit above p$K$?

### Hint: Share of a weight

Divide the weight of the charged state by the sum of both weights.

### Solution

$y=10$, so the share is $10/(1+10)=91\%$. This is the two-level unit that you know. Here the "energy" is the price of giving a proton to the water, and pH sets this price.

## [pair] Two groups, four states

Now put two equal groups next to each other. List the four states and their weights. Two charges repel, so the state with both charged gets an extra factor $\omega=e^{-\varepsilon/k_BT}$, where $\varepsilon$ is the cost of the neighbor.

A chemist measures two constants for such a molecule: one for losing the first proton and one for losing the second. First let $\varepsilon=0$. How far apart are the two p$K_a$ values, although the groups are the same?

### Hint: Count the ways

The first proton can leave from two places. After that, how many places can take a proton back?

### Hint: From weights to constants

The molecules with one charge have the total weight $2y$, those with none $1$, and those with two $y^2\omega$. The first constant belongs to the pH at which $2y=1$.

### Solution

| State | Weight |
|---|---|
| Neutral, neutral | $1$ |
| Charged, neutral | $y$ |
| Neutral, charged | $y$ |
| Charged, charged | $y^2\omega$ |

The first constant is $K_1=2K$, because there are two ways to lose a proton. The second is $K_2=K\omega/2$, because there are two ways to take one back. So

$$
{\rm p}K_2-{\rm p}K_1=\log_{10}4+\frac{\varepsilon}{2.303\,k_BT}.
$$

Without any repulsion the gap is $0.60$. **Counting alone separates two equal groups.** Someone who sees two different constants might say that one group is the stronger acid. Both are the same.

## [measure] Ask real molecules

In these molecules two equal acid groups sit at the ends of a short chain of $n$ carbon groups. The constants [were measured in water](https://pmc.ncbi.nlm.nih.gov/articles/PMC3511335/table/t2).

| Acid | $n$ | p$K_1$ | p$K_2$ | Gap |
|---|---|---|---|---|
| Azelaic | $7$ | $4.55$ | $5.41$ | $0.86$ |
| Suberic | $6$ | $4.52$ | $5.40$ | $0.88$ |
| Pimelic | $5$ | $4.48$ | $5.42$ | $0.94$ |
| Adipic | $4$ | $4.42$ | $5.41$ | $0.99$ |
| Glutaric | $3$ | $4.34$ | $5.42$ | $1.08$ |

Before you calculate: does the trend agree with the picture? Then find $\varepsilon/k_BT$ for glutaric acid. In water, two charges at the distance $d$ repel with $\varepsilon/k_BT\approx0.71\,\mathrm{nm}/d$. Which distance does your value suggest?

### Hint: Take away the counting

Only the part of the gap above $0.60$ comes from repulsion.

### Solution

The gap is always larger than $0.60$ and grows as the groups come closer. Both agree with repulsion.

For glutaric acid $1.08-0.60=0.48$, and $0.48\times2.303=1.1$. So the neighbor costs about one $k_BT$. The distance is $0.71/1.1=0.65\,\mathrm{nm}$. For azelaic acid the same steps give $0.59$ and $1.2\,\mathrm{nm}$.

Compare with the molecules. The carbon atoms of the two acid groups are at most about $0.50$ and $1.0\,\mathrm{nm}$ apart, and the charges sit on the oxygen atoms a little farther out. **Two numbers from a titration have measured the length of a molecule.** Do not trust the last digit: the molecules bend, and the space between the charges is not only water.

## [chain] From two to thousands

In poly(acrylic acid), neighboring groups are separated by the same three carbons as in glutaric acid. So use the same cost, $0.48$ in pH units. A group alone would have p$K=4.34+0.30=4.64$. (Why $0.30$? It takes away the factor of two from counting.)

At which pH is a long chain half charged? Reason first: at that point, how many of the two neighbors of a group are charged on average? Then test your answer with the experiment.

{{experiment:a-chain-of-acids}}

### Hint: Alone, pair, chain

At half charge, a group in a pair has half a charged neighbor on average. A group in a chain has twice as many neighbors.

### Solution

On average one of two neighbors is charged, so the price rises by one full unit of $0.48$. The chain is half charged at pH $4.64+0.48=5.12$. For the pair it is $4.64+0.24=4.88$.

At pH $4.64$, where a single group is half charged, only about a third of the chain is charged. The chain keeps its protons.

The curve also becomes *flatter*. Hemoglobin does the opposite. Its sites help each other, and its curve becomes steeper. Here each charge makes the next one harder. Look at the last number in the experiment: next to a charge, a charge is rarer than elsewhere. Neighbors take turns.

## [attack] A real chain disagrees

Measurements on poly(acrylic acid) in water *without added salt* give a half-charged chain [at pH $6.1$ to $6.3$](https://pmc.ncbi.nlm.nih.gov/articles/PMC10007678/). The model says $5.1$. The model is wrong by a full unit, in a definite direction.

What did we leave out? Name one cause, and an experiment that would test it without changing the polymer.

### Hint: Who else is there?

A charge on the chain feels its neighbor. Does it stop there?

### Solution

The likely cause is all the *other* charges. In pure water the repulsion reaches far beyond the next neighbor, and dozens of charges on the chain raise the price of the next one.

Test it with salt. Ions from the salt gather around each charge and [hide it from distant ones](../concepts/ions-in-solution.html). If the picture is right, added salt should lower the pH at half charge and bring it closer to the model of next neighbors. If the groups on the chain simply had a different p$K$ of their own, salt would change the result much less.

The model did well for two groups and failed for a thousand. That is useful: it tells you *where* the missing piece is.

## [close] Close everything

Explain in five sentences why a chain of weak acids holds its protons longer than a single group. Then predict: a gel made of such chains lies in water at pH $4$, and you raise the pH to $8$. What happens to its size, and what does a spoon of salt do afterward?

### Solution

A complete explanation says that a group is charged or neutral, that pH sets the price of giving the proton away, that a charged neighbor adds to this price, and that the price therefore rises as the chain charges up.

At pH $8$ most groups are charged. They repel each other, and they also hold many small ions inside the gel, which draw water in by [osmosis](../concepts/dilute-solutions.html). The gel swells. Salt weakens both effects and the gel shrinks. This is why a diaper holds much less salt water than pure water.
