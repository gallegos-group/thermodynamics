---
{
  "title": "A box you can shake",
  "description": "Shake a box of molecules fifty times, and find out why large things give the same answer every time.",
  "format": "investigation",
  "level": "foundational",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Measure how the scatter of a count depends on its size.",
    "Predict the scatter for a real piece of matter."
  ],
  "prerequisites": [
    "None. You only need to know what a percentage is."
  ],
  "concepts": [
    "counting-and-fluctuations",
    "the-research-loop"
  ],
  "labs": [
    "bench-shaken-box",
    "macroscopic-predictability"
  ],
  "checks": {
    "explain": [
      {
        "id": "coins",
        "label": "Scatter for N = 400 molecules (%) · Absolute tolerance 0.2",
        "target": 2.5,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "Four times more molecules than 100, so half the scatter."
      }
    ]
  }
}
---

Weigh a stone twice and you get the same answer. Ask two people for their opinion and you do not. Before we measure anything about matter, we should ask why matter is so willing to repeat itself.

Here is a box with a line painted across the middle. The molecules inside go wherever chance takes them. You shake the box, count the molecules on the left, and shake again.

## [guess] Guess before you shake

With $10$ molecules, the share on the left jumps around by about $16\%$ of the total. What will happen with $1000$ molecules? With $100\,000$? Give a number for each, and a reason.

{{notebook:guess|My guess, and my reason}}

### Solution: Compare with other guesses

Most people choose one of three answers.

- *The scatter stays the same.* Every experiment has its error.
- *A hundred times more molecules, a hundred times less scatter.* More is better.
- *It gets smaller, but more slowly than that.*

All three are reasonable. Do not decide by taste. You have a box.

## [measure] Push the button

Take one reading at $N=100$, and then a few more without changing anything. The readings differ. That is the scatter of a scatter, and you will meet it in every instrument from now on.

Then measure along the whole range. Use the logarithmic drawing if the large boxes are hard to see.

{{experiment:bench-shaken-box}}

{{notebook:saw|What I saw}}

### Solution: What you should see

The scatter falls from about $16\%$ to about $0.05\%$ between $10$ and a million molecules. On logarithmic axes the points lie on a straight line. The line falls by one unit while $N$ grows by two.

## [explain] Which explanation survives?

Try the three explanations on your readings, each with its best value. Then predict the scatter for $N=400$ without measuring it.

### Hint: Read the slope

A drop of one unit in $\log_{10}$ is a factor of $10$. How much larger did $N$ have to be?

### Solution

Only the third one survives. The scatter is $50\%/\sqrt N$, so $400$ molecules scatter by $2.5\%$.

The reason is in the coins. Each molecule votes left or right. If one more goes left by chance, another may go right and cancel it. Most of the votes cancel, but not all. What remains grows like $\sqrt N$, and compared with $N$ it shrinks like $1/\sqrt N$.

## [attack] What else could it be?

A friend says: "Your instrument simply counts large numbers more carefully." How could you find out whether the scatter belongs to the *instrument* or to the *molecules*?

### Solution

Freeze the box. If the molecules stop moving and the instrument counts the same box fifty times, then all scatter that is left belongs to the instrument. In our box it would be zero. The scatter belongs to the molecules. [Real fluctuations of this kind](../people/are-atoms-real.html) convinced the last doubters that atoms exist.

## [close] Say it with everything closed

A glass of water holds about $10^{25}$ molecules. How much does the share in its left half scatter? Why can you drink from it without worrying? Write two sentences.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

About $50\%/\sqrt{10^{25}}\approx10^{-11}\%$. Nothing holds the water in place. It is calm because so many independent accidents cancel. (Molecules of a liquid are not quite independent, but this changes the number and not the idea.)

So we may speak of *the* temperature and *the* pressure of a large thing. The next stop uses this at once. It lets two large things touch.

*The theory:* [Why the summary becomes sharp](../concepts/counting-and-fluctuations.html#5-averages-fluctuations-and-the-emergence-of-predictability). *More to play with:* [macroscopic predictability](../lab/macroscopic-predictability.html).
