---
{
  "title": "A cylinder in the sun",
  "description": "Design problem: decide how much liquefied propane may go into a cylinder that can get hot.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Use an equation of state to set a safe filling.",
    "Judge whether an error in a liquid density is on the safe side."
  ],
  "prerequisites": [
    "Vapor pressure and liquid volume from an equation of state."
  ],
  "concepts": [
    "vapor-pressure",
    "cubic-equations-of-state",
    "choosing-a-model"
  ],
  "labs": [
    "fill-a-cylinder",
    "equation-league"
  ],
  "checks": {
    "level": [
      {
        "id": "percent",
        "label": "Share of the cylinder filled with liquid at 15 °C (%) · Absolute tolerance 1.5",
        "target": 83,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "The volume of 0.42 kg of liquid is 0.42/0.507 liters."
      }
    ],
    "limit": [
      {
        "id": "filling",
        "label": "Largest filling that leaves some vapor at 55 °C (kg/L) · Absolute tolerance 0.004",
        "target": 0.439,
        "abs_tol": 0.004,
        "rel_tol": 0,
        "feedback": "At the limit the whole cylinder is filled with boiling liquid."
      }
    ]
  }
}
---

You design the filling station for propane cylinders. A full cylinder may lie in a hot car or in the sun. Customers want as much propane as possible. The cylinder must survive.

How much do you fill in?

*This is an exercise in choosing a model. Real cylinders are filled by trained people according to the law and the marking on the cylinder.*

## [guess] Up or down?

A closed cylinder is $83\%$ full of liquid propane. The rest is vapor. The sun warms it. Does the liquid level rise or fall? After all, some liquid evaporates.

What happens to the pressure if the vapor space ever disappears?

{{notebook:guess|My guess, with a picture of the molecules}}

### Solution: Compare with other guesses

Two things compete. Some molecules leave the liquid, which lowers the level. The liquid itself expands, which raises it. The answer depends on how much was filled in. In a cylinder that starts nearly full, the expansion wins.

## [level] The level at the filling station

You fill $0.42\,\mathrm{kg}$ of propane per liter of cylinder at $15\,^\circ\mathrm C$. Liquid propane has a density of $0.507\,\mathrm{kg/L}$ there. Which share of the cylinder does the liquid take, if you ignore the vapor?

### Solution

$0.42/0.507=0.83$. The liquid takes $83\%$ of the space. The remaining $17\%$ look like a waste. They are the most important part of the design.

## [limit] The hottest day

Design for $55\,^\circ\mathrm C=328\,\mathrm K$. United States rules use nearly the same temperature, $130\,^\circ\mathrm F$, when they [demand that some gases must not fill the cylinder with liquid](https://www.law.cornell.edu/cfr/text/49/173.304a).

At $55\,^\circ\mathrm C$ boiling liquid propane has a reference density of $0.439\,\mathrm{kg/L}$. What is the largest filling, in kilograms per liter of cylinder, that still leaves a trace of vapor?

### Solution

If the whole cylinder holds boiling liquid, the filling equals the density of that liquid, $0.439\,\mathrm{kg/L}$. With less than that, a cushion of vapor remains.

## [measure] Heat the cylinder

Fill in $0.42$ and raise the temperature. Then try $0.50$. Watch the pressure at the moment when the liquid reaches the top.

{{experiment:fill-a-cylinder}}

{{notebook:saw|What happens before and after the cylinder is full of liquid}}

### Solution: What you should see

As long as vapor is left, the pressure follows the vapor pressure, about $19\,\mathrm{bar}$ at $328\,\mathrm K$. It does not matter how much you filled in. The vapor is a spring that gives way.

With $0.50\,\mathrm{kg/L}$ the liquid reaches the top on a mild day. Then the pressure climbs by several bar for every degree. The reference equation gives a little over $200\,\mathrm{bar}$ at $328\,\mathrm K$. Peng–Robinson gives $105$.

Now look at that difference. A liquid without a cushion is so stiff that a small error in its volume becomes a huge error in the pressure. **Do not design for a full cylinder with a better equation. Design so that it is never full.**

## [choose] Which equation do you trust with this?

Set the temperature to $328\,\mathrm K$. For each equation, find the largest filling that leaves vapor. Compare it with the reference value $0.439$. Which equations would lead you to waste space? Which would lead you into danger?

{{notebook:choose|Equation, largest filling, wasteful or dangerous}}

### Hint: Find it quickly

Change the filling until the cylinder is just full of liquid at $328\,\mathrm K$.

### Solution

| Equation | Largest filling at $55\,^\circ\mathrm C$ (kg/L) | Verdict |
|---|---|---|
| Van der Waals | $0.28$ | Very wasteful |
| Soave–Redlich–Kwong | $0.39$ | Wastes $12\%$ |
| Peng–Robinson, volume corrected | $0.42$ | Slightly careful |
| Peng–Robinson | $0.44$ | Right here |
| PC-SAFT | $0.44$ | Right |
| Reference | $0.439$ | |
| Hard spheres + fading attraction | $0.46$ | Dangerous |

A filling of $0.457\,\mathrm{kg/L}$, as the last equation allows, would bring the real cylinder to about $52\,\mathrm{bar}$ at $328\,\mathrm K$ and $93\,\mathrm{bar}$ ten degrees later. With some vapor left it would be $19$ and $23$.

An error of $4\%$ is not simply "small". It has a direction. For a mirror in a museum both directions are harmless. Here one direction costs money and the other costs a cylinder.

## [attack] Right by luck?

Peng–Robinson hits the target. Go back to the [league](../lab/equations-and-data.html#equation-league) and look at its error for the liquid volume of propane from cold to hot. Would you use it for the filling limit of a cylinder that stays below $0\,^\circ\mathrm C$?

### Solution

Its error runs from $-6\%$ in the cold to positive values near the critical temperature. On the way it passes through zero, and it does so close to $55\,^\circ\mathrm C$. At this one temperature Peng–Robinson is right by luck.

In the cold it says that the liquid is denser than it really is. That is the dangerous direction. The corrected version or PC-SAFT is the better choice, and a table of measured densities is better still.

## [decide] Sign the design

Write down your filling, the equation you used, and your margin. Then compare with the rule. For propane with a specific gravity of $0.504$ to $0.510$ [the United States limit](https://www.law.cornell.edu/cfr/text/49/173.304a) is $42\%$ of the weight of water that the cylinder holds, which is about $0.42\,\mathrm{kg/L}$.

{{notebook:decide|My filling, my equation, my margin, and what I would still check}}

### Solution

The legal value lies $4\%$ below the reference limit of $0.439$. This leaves about $4\%$ of the cylinder as vapor at $55\,^\circ\mathrm C$, enough for a small overfilling or for a day that is a little hotter. At $0.42$ the cylinder becomes full of liquid only near $337\,\mathrm K$, or $64\,^\circ\mathrm C$.

A good report also says what was not covered: a fire, propane that contains other gases, and a scale that is wrong. Safety valves exist because every design forgets something.

## [close] Say it with everything closed

Why does the pressure in a half-full cylinder tell you nothing about how much is left? Why must a cylinder never be completely full of liquid?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

While both phases are present, the pressure is set by the balance of leaving and returning molecules. This balance depends on temperature and not on amounts. So the gauge stays the same until the last drop is gone. A barbecue cylinder has to be weighed.

A vapor yields when the liquid expands. Molecules in a liquid already touch. Without the vapor, expansion can only squeeze them, and that costs an enormous pressure.

Real propane is never pure. What happens to the pressure if there is some carbon dioxide in it? An equation that knows both substances perfectly may still not know how they get along.

*The theory:* [why a fluid splits in two](../concepts/why-a-fluid-splits-in-two.html).
