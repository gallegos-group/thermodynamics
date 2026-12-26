---
{
  "title": "A drum that splits a stream",
  "description": "Design problem: choose the temperature and pressure of a flash drum, and find out what a wrong model would have cost.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Solve a flash by hand from measured compositions.",
    "Choose operating conditions that meet a specification and test them with a second model."
  ],
  "prerequisites": [
    "The lever rule or a material balance for two phases.",
    "The interaction parameter of a mixture."
  ],
  "concepts": [
    "flash-calculation",
    "modified-raoult",
    "choosing-a-model"
  ],
  "labs": [
    "size-a-flash-drum",
    "fit-a-mixture"
  ],
  "checks": {
    "hand": [
      {
        "id": "share",
        "label": "Share of the feed that leaves as vapor · Absolute tolerance 0.01",
        "target": 0.501,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "Use z = (1 − V)x + V y with the measured compositions."
      },
      {
        "id": "recovered",
        "label": "Share of the CO₂ that leaves with the vapor · Absolute tolerance 0.015",
        "target": 0.726,
        "abs_tol": 0.015,
        "rel_tol": 0,
        "feedback": "Compare V y with z."
      }
    ],
    "design": [
      {
        "id": "pressure",
        "label": "A pressure that meets both demands at 273.15 K (bar) · Absolute tolerance 0.5",
        "target": 16.2,
        "abs_tol": 0.5,
        "rel_tol": 0,
        "feedback": "Raise the pressure until the vapor is pure enough. Stop before the recovery becomes too small."
      }
    ]
  }
}
---

A stream of $100\,\mathrm{mol/s}$ contains equal amounts of carbon dioxide and propane. You cool it and let it into a drum. Vapor leaves at the top and liquid at the bottom. This is the cheapest separation there is: one vessel and no moving parts.

**Your client wants**

1. a vapor with at least $70\%$ carbon dioxide,
2. at least $75\%$ of all the carbon dioxide in that vapor,
3. a drum that is as warm as possible, because cooling is expensive.

## [guess] What do the knobs do?

Raise the pressure at fixed temperature. Does the vapor become purer or less pure? Do you recover more or less of the carbon dioxide? Can you have both?

{{notebook:guess|What pressure does, what temperature does, and why}}

### Solution: Compare with other guesses

Think of a door that is hard to pass. If hardly anybody passes, those who do are the eager ones. The few are special, but they are few. Purity and recovery pull in opposite directions.

## [hand] A flash without a computer

Kim and Kim measured at $273.15\,\mathrm K$ and $17.4\,\mathrm{bar}$: the liquid contains $27.5\%$ carbon dioxide and the vapor $72.4\%$. Your feed contains $50\%$.

Which share $V$ of the feed becomes vapor? Which share of the carbon dioxide leaves with it? Does this meet the demands?

### Hint: Two buckets

One mole of feed becomes $V$ moles of vapor and $1-V$ moles of liquid. Count the carbon dioxide in both.

### Solution

$0.5=(1-V)\,0.275+V\,0.724$ gives $V=0.225/0.449=0.50$. The vapor carries $0.50\times0.724=0.363\,\mathrm{mol}$ of the $0.5\,\mathrm{mol}$ of carbon dioxide, which is $73\%$.

The purity is fine, but the recovery is slightly too small. So the pressure must be a little lower.

Notice what you needed: only two compositions. The whole difficulty of a flash lies in knowing them.

## [design] Find the conditions

First test the equation. Set $273.15\,\mathrm K$ and $17.4\,\mathrm{bar}$ and compare with your hand calculation. Then look for a pressure that meets both demands. After that try the other temperatures.

{{experiment:size-a-flash-drum}}

{{notebook:design|Temperatures that work, the range of pressure at each, and my choice}}

### Solution

Peng–Robinson with $k_{12}=0.13$ gives $V=0.48$ and $73.5\%$ carbon dioxide at the test point. This is close to the measured values.

| Temperature | Pressures that meet both demands |
|---|---|
| $253\,\mathrm K$ | about $8$ to $9.5\,\mathrm{bar}$ |
| $263\,\mathrm K$ | about $11.5$ to $12.7\,\mathrm{bar}$ |
| $273\,\mathrm K$ | about $15.6$ to $16.6\,\mathrm{bar}$ |
| $283\,\mathrm K$ and above | none |

The warmest temperature that works is $273\,\mathrm K$, with a pressure near $16\,\mathrm{bar}$. The vapor then holds about $71\%$ carbon dioxide and $78\%$ of what came in.

In a warm drum the two phases resemble each other more, so one step separates less.

## [mistake] The same design with the wrong model

Your colleague used the same equation but forgot the correction, so $k_{12}=0$. Repeat the search. What would your colleague report to the client? What would your colleague say about the drum at $17.4\,\mathrm{bar}$?

{{notebook:mistake|The report of my colleague}}

### Solution

At $273.15\,\mathrm K$ and $17.4\,\mathrm{bar}$ the uncorrected equation gives almost no vapor, only about $4\%$ of the feed. In reality half of the feed is vapor. The pipe at the top would be more than ten times too small.

Your colleague finds *no* temperature at which both demands can be met and reports: "One drum cannot do this. We need a column." The client pays for a column, and nobody ever learns that a drum would have been enough.

Such a mistake makes no noise. The program converged, and the balances closed to the last digit. **A material balance checks your arithmetic. It does not check your model.**

## [attack] How sure are you?

The window at $273\,\mathrm K$ is about $1\,\mathrm{bar}$ wide. Try Soave with $0.14$ and PC-SAFT with $0.11$. Do they agree? Is this agreement proof? What would you do before you order the steel?

{{notebook:attack|My tests and my margin}}

### Solution

All three put the window at nearly the same place. That is reassuring, but all three were fitted to the *same* measurements. If these were wrong, all three would be wrong together.

The measured point offers a better test. At $17.4\,\mathrm{bar}$ the measurement gives a recovery of $73\%$ and the equation $71\%$. So the equation is a little pessimistic there, and the remaining doubt is about two percentage points. The demand of $75\%$ is met with $3$ points to spare at $16\,\mathrm{bar}$. That is little.

Reasonable answers are: choose a slightly colder drum to widen the window, make the pressure adjustable, measure one more point at $16\,\mathrm{bar}$, or ask the client whether $73\%$ would do. The last one is often the cheapest.

## [close] Say it with everything closed

Your client asks why the feed composition does not appear in the compositions of the two products. Explain it. Then say what does change when the feed becomes richer in carbon dioxide.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

At fixed temperature and pressure the two phases must be in balance with each other, and for two substances this fixes both compositions. The feed only decides how much of each phase appears. A richer feed gives more vapor of the same composition. If the feed leaves the range between the two compositions, only one phase remains and the drum separates nothing.

Here a drum works because vapor and liquid differ. What if a mixture boils without any difference between them?

*The theory:* [four questions, one set of equations](../concepts/boiling-a-mixture.html#four-questions-one-set-of-equations).
