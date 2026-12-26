---
{
  "title": "Eight equations, one substance",
  "description": "Put eight equations of state against data for one substance, and find out what winning means.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Judge an equation of state by its error against data.",
    "Tell measured, reference, and simulated values apart."
  ],
  "prerequisites": [
    "The van der Waals and Peng–Robinson equations.",
    "A vapor pressure is the pressure at which liquid and gas coexist."
  ],
  "concepts": [
    "cubic-equations-of-state",
    "vapor-pressure",
    "choosing-a-model"
  ],
  "labs": [
    "equation-league",
    "vapor-pressure-from-an-equation-of-state"
  ],
  "checks": {
    "hand": [
      {
        "id": "bar",
        "label": "Vapor pressure of propane at 0.7 Tc from the acentric factor (bar) · Absolute tolerance 0.08",
        "target": 3.0,
        "abs_tol": 0.08,
        "rel_tol": 0,
        "feedback": "Use log₁₀(P/Pc) = −1 − ω, with Pc = 42.5 bar and ω = 0.152."
      },
      {
        "id": "waals",
        "label": "The same pressure from the van der Waals equation (bar) · Absolute tolerance 0.2",
        "target": 8.5,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "The van der Waals equation gives P = 0.2005 Pc at 0.7 Tc for every substance."
      }
    ]
  }
}
---

A process simulator shows a list of equations of state. All of them run. All of them give a number. Which number should you believe?

You will not find out by reading the names. You find out by holding the equations against data. Here are eight of them, from 1873 to 2001, and eight fluids.

## [guess] Place your bets

Each equation gets a few facts about propane, such as its critical temperature and pressure. From these it must predict two things:

- the **vapor pressure**, at which liquid and gas live together,
- the **volume of the boiling liquid**.

One describes how easily molecules leave. The other describes how tightly they pack. Which of the two is harder to predict? Will the same equation win both times?

{{notebook:guess|My bets, with a reason}}

### Solution: Compare with other guesses

Many people expect the volume to be easy, because a volume seems so simple. Others expect the newest equation to win everywhere. Keep your bet and look.

## [data] Where do the points come from?

Before you judge an equation, judge the judge. The experiment uses three kinds of points:

| Color | Kind | What it is |
|---|---|---|
| Gold | Measured | Somebody read an instrument. The value has a small random error, and it exists only where somebody measured. |
| Blue | Reference | An equation with dozens of constants, fitted to thousands of measurements by specialists. Smooth and very good, but not a measurement. |
| Dark | Simulated | A computer moved particles with an exactly known attraction. No real substance is involved. |

An equation agrees perfectly with blue points. Does that prove that it describes nature?

### Solution

It proves that it agrees with another equation. The reference equation is usually trustworthy, because so many measurements stand behind it. But where there were no measurements it is a guess too. The measured points here were compared with the reference equations before they went on this page. For the pure substances they agree within $1\%$, so for our purpose both are good judges.

Simulated points answer a different question. They cannot tell you about propane. They tell you whether an equation handles a *known* attraction correctly.

## [hand] One calculation by hand

Start with something you can check without a computer. The **acentric factor** $\omega$ of a substance is defined by its vapor pressure at $T=0.7\,T_c$:

$$
\log_{10}\frac{P}{P_c}=-1-\omega .
$$

For propane $P_c=42.5\,\mathrm{bar}$ and $\omega=0.152$. What is its vapor pressure at $0.7\,T_c=259\,\mathrm K$?

The van der Waals equation does not know $\omega$. It says $P=0.2005\,P_c$ at this temperature, for every substance on Earth. What does it give for propane?

### Hint: The first number

$10^{-1.152}$ is a little less than $10^{-1}=0.1$. So the answer must be a little less than $4\,\mathrm{bar}$.

### Solution

$42.5\times10^{-1.152}=42.5\times0.0705=3.0\,\mathrm{bar}$. The van der Waals equation gives $42.5\times0.2005=8.5\,\mathrm{bar}$, almost three times too much.

So you know two things before the experiment starts. An equation that is told $\omega$ knows the right answer at this temperature. An equation that is not told $\omega$ has little chance.

## [measure] Run the league

Begin with the vapor pressure of propane. Then change the property to the volume of the liquid. Look at the ranking and at the lower graph, which shows where each equation goes wrong.

{{experiment:equation-league}}

{{notebook:saw|The ranking for pressure, the ranking for volume, and what surprised me}}

### Solution: What you should see

For the **vapor pressure of propane**, PC-SAFT and Peng–Robinson miss by a few tenths of a percent. Soave–Redlich–Kwong misses by $1\%$, Redlich–Kwong by $14\%$, and van der Waals by $75\%$.

For the **liquid volume**, the order changes. PC-SAFT stays within $0.3\%$. Peng–Robinson misses by about $5\%$ and Soave by $8\%$. The volume is the harder test.

The lower graph shows a common pattern. The errors in the pressure are small near the critical temperature and grow in the cold. All equations are nailed to the critical point. The farther you go from the nail, the more they swing.

## [explain] What did each equation already know?

Open the table under the graphs. Its last column shows what each equation asks for. Use it to explain the ranking. Is Peng–Robinson a good *prediction* of the vapor pressure?

### Hint: Think of an exam

One student is told the answer to question 7 beforehand. All questions are similar. How do you judge that student's result?

### Solution

The equations with $\omega$ were told one point of the vapor pressure curve. They also know the critical point, which is its upper end. Two points fix most of a nearly straight line. So a good vapor pressure is an achievement, but a modest one.

Nobody told Peng–Robinson the volume of the liquid. That is an honest test, and it does worse.

PC-SAFT has the best score, and it was told the most. Its three numbers for propane were fitted to vapor pressures *and* liquid volumes. **Always ask what a model knew before you admire what it says.**

## [attack] Try to dethrone the winner

Change the substance. Find one case in which each of these is true:

1. A very old equation beats Peng–Robinson.
2. The ranking for the liquid volume is different from that of propane.
3. PC-SAFT is not the best.

Then look at the simulated particles. Their attraction is known exactly. Here PC-SAFT was given their true size and attraction and nothing was fitted to them.

{{notebook:attack|My three cases}}

### Solution

1. For the liquid volume of **methane**, Redlich–Kwong from 1949 misses by $1.8\%$ and Peng–Robinson by nearly $10\%$.
2. That is also a changed ranking. For **R-32**, a very polar molecule, the hard-sphere equation with fading attraction beats Peng–Robinson, although it was near the bottom for propane.
3. For the vapor pressure of **carbon dioxide**, Peng–Robinson and Soave are better. For the volume of **water**, the corrected Peng–Robinson equation is slightly better.

For the simulated particles PC-SAFT is about $3\%$ off with nothing fitted to them. That is a real prediction, and it is a good one.

No equation wins everywhere. An equation that is best for propane may be poor for water. So the question "Which equation is the best?" has no answer. The question "Which equation is good enough for *this* substance, *this* property, and *these* temperatures?" does.

## [close] Say it with everything closed

A company sells you a new equation of state. The brochure shows a perfect curve through the vapor pressures of twenty substances. Write down three questions for the salesperson.

{{notebook:own|My three questions}}

### Solution: Compare your explanation

Good questions are: Were these vapor pressures used to find the constants? How good are the liquid volumes, which are harder? Are the points measurements or another equation? How does the error change far from the critical temperature? What happens with water?

You have seen *that* some equations do better. You have not seen *why*. What was repaired between 1873 and 1976, and which repair helped which property? Next you do the repairs yourself.

*The theory:* [two repairs](../concepts/equations-of-state-for-real-fluids.html#two-repairs). *More to play with:* [a vapor pressure from an equation](../lab/phase-equilibrium.html#vapor-pressure-from-an-equation-of-state).
