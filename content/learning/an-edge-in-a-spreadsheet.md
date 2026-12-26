---
{
  "title": "An edge in a spreadsheet",
  "description": "Do one step by hand, let a spreadsheet do the rest, and compare your surface tension with argon.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Carry out a density functional calculation by hand and in a spreadsheet.",
    "Turn the result into a surface tension and judge it against a measurement.",
    "Find the pressure at which a crack fills and at which it empties."
  ],
  "prerequisites": [
    "The article on calculating the edge of a liquid. No programming is needed."
  ],
  "concepts": [
    "layer-density-functional",
    "surface-tension",
    "contact-angle",
    "confined-phase-change"
  ],
  "labs": [
    "guess-the-edge",
    "argon-at-its-edge",
    "a-crack-that-fills-and-empties"
  ],
  "checks": {
    "step": [
      {
        "id": "last-layer",
        "label": "New share of the last liquid layer · Absolute tolerance 0.004",
        "target": 0.829,
        "abs_tol": 0.004,
        "rel_tol": 0,
        "feedback": "First u = -3 + 4x + left + right with x = left = 0.914 and right = 0.086. Then divide by 1.05."
      }
    ],
    "price": [
      {
        "id": "sharp",
        "label": "Cost of the sharp cut (bonds per place) · Absolute tolerance 0.004",
        "target": 0.343,
        "abs_tol": 0.004,
        "rel_tol": 0,
        "feedback": "Square the jump in the filled share and take half."
      }
    ],
    "sheet": [
      {
        "id": "tension",
        "label": "Surface tension at 0.7 of the critical temperature (bonds per place) · Absolute tolerance 0.002",
        "target": 0.237,
        "abs_tol": 0.002,
        "rel_tol": 0,
        "feedback": "Read the cell with the surface tension. The temperature cell must be 0.7."
      }
    ],
    "argon": [
      {
        "id": "millinewton",
        "label": "Surface tension of the model argon (mN/m) · Absolute tolerance 0.06",
        "target": 2.51,
        "abs_tol": 0.06,
        "rel_tol": 0,
        "feedback": "Multiply by the bond in joules and divide by the area of one place in square meters. Then multiply by 1000."
      }
    ],
    "crack": [
      {
        "id": "fills",
        "label": "P/P₀ at which the empty crack fills · Absolute tolerance 0.012",
        "target": 0.973,
        "abs_tol": 0.012,
        "rel_tol": 0,
        "feedback": "Watch the result of the upper block. Raise P/P₀ in steps of 0.01 near 0.97."
      },
      {
        "id": "empties",
        "label": "P/P₀ at which the full crack empties · Absolute tolerance 0.012",
        "target": 0.769,
        "abs_tol": 0.012,
        "rel_tol": 0,
        "feedback": "Watch the lower block. Lower P/P₀ in steps of 0.01 near 0.77."
      }
    ]
  }
}
---

Download [the spreadsheet](../downloads/layers.xlsx). It opens in Excel, LibreOffice, and similar programs. Change only the yellow cells. Do not open it yet. The first three steps need a pencil and a calculator.

The model comes from [Calculate the edge of a liquid](../concepts/calculate-the-edge-of-a-liquid.html). Molecules sit on a cubic grid. A layer is described by its filled share $x$. All energies are counted in bonds.

## [guess] Draw it first

Draw the filled share of ten layers across the edge of a cold liquid. Then draw it again for a liquid that is almost at its critical point. What do you expect for the surface tension in the two cases?

### Solution

Cold: nearly full layers, then nearly empty ones, with a change over one or two layers. Almost critical: a small difference and a slow change over many layers. The tension is large in the first case and nearly zero in the second, because an edge between two almost equal phases costs almost nothing.

## [step] One layer by hand

At $T=0.7\,T_c$ the thermal energy is $k_BT=1.05$ bonds. The liquid has $x=0.914$ and the vapor $0.086$. Start with a sharp cut. Use the rule

$$
u=-3+4x+x_{\text{left}}+x_{\text{right}},\qquad x_{\text{new}}=\frac{1}{1+e^{-u/1.05}}
$$

for the last liquid layer.

### Hint: What are its neighbors?

The layer on the left is liquid, $0.914$. The layer on the right is vapor, $0.086$. The layer itself still has $x=0.914$.

### Hint: The exponential

$u=-3+3.656+0.914+0.086=1.656$. Then $u/1.05=1.577$, and $e^{-1.577}=0.207$.

### Solution

$x_{\text{new}}=1/1.207=0.829$. The layer gives away some molecules, because it has a poor neighbor on one side. By symmetry the first vapor layer rises to $0.171$.

## [price] What does the sharp cut cost?

For a sharp cut there is a short formula: half the square of the jump, $\tfrac12(x_{\text{liquid}}-x_{\text{vapor}})^2$. Calculate it. Then explain why it gives $\tfrac12$ for a very cold liquid.

### Hint: Count bonds

In a very cold liquid all places are filled and the vapor is empty. How many bonds did you cut, and how many surfaces did you make?

### Solution

$\tfrac12(0.914-0.086)^2=0.343$ bonds for each place of the surface. In the cold the jump is one. A cut breaks one bond per place and makes two surfaces, so each costs one half.

## [sheet] Let the spreadsheet repeat it

Open the sheet *Edge*. Find your number $0.829$ in it. Then follow the row *cost* from left to right. What is the surface tension, and how much did the liquid save by spreading its edge?

### Hint: Where to look

The column with the heading $1$ is the first sweep. The last liquid layer is *layer 10*.

### Solution

The cost falls from $0.343$ to $0.237$ bonds per place. That is a saving of $31\%$. The cost never rises from one sweep to the next. Most of the gain comes in the first few sweeps.

You have done a density functional calculation: you wrote down the cost of a density, and you looked for the density that costs least.

## [argon] Is this argon?

For argon one bond is $1.387\times10^{-21}\,\mathrm J$, from its critical temperature, and one place has a side of $0.362\,\mathrm{nm}$, from the density of its liquid. Calculate the surface tension at $0.7\,T_c=105\,\mathrm K$ in $\mathrm{mN/m}$. The measured value is $8.2$.

### Hint: Units

The area of one place is $(0.362\times10^{-9}\,\mathrm m)^2=1.31\times10^{-19}\,\mathrm{m^2}$. One $\mathrm{J/m^2}$ equals $1000\,\mathrm{mN/m}$.

### Solution

$0.237\times1.387\times10^{-21}/1.31\times10^{-19}=2.51\times10^{-3}\,\mathrm{J/m^2}=2.5\,\mathrm{mN/m}$.

Too small by a factor of three. The arithmetic is right, and the model is too simple. On a grid the bonds must be weak to make the liquid boil at the right temperature. The [experiment](../lab/edges-and-pores.html#argon-at-its-edge) shows the same method with molecules that may sit anywhere. It gives $7.7$.

## [warm] Predict, then warm it

Before you change the temperature, predict: at $0.9\,T_c$, is the tension about $0.9/0.7$ times smaller, half as large, or much smaller? Then try $0.5$, $0.6$, $0.7$, $0.8$, and $0.9$ and make a small plot.

### Solution

You find $0.408$, $0.331$, $0.237$, $0.139$, and $0.052$ bonds per place. At $0.9$ the tension is only about a fifth of the value at $0.7$. Two things shrink together: the difference between the phases, and the sharpness of the edge.

## [crack] A crack with two answers

Go to the sheet *Crack*. A crack of six layers lies between two walls that pull with one bond. The upper block starts empty and the lower block starts full.

Find the pressure at which the empty crack fills, and the pressure at which the full crack empties.

### Hint: How to search

Change $P/P_0$ from $0.70$ to $1.00$ in steps of $0.05$. Note both shares. Then use smaller steps where one of them jumps.

### Hint: Not settled?

Very close to a jump the sheet needs more sweeps than it has. The cell *Settled?* tells you. Move a little away from the jump.

### Solution

The empty crack fills at $P/P_0=0.97$. The full crack empties at $0.77$. Between them both states exist. The line *Stable* shows which one costs less. It changes from the emptier to the fuller state at about $0.89$.

So the vapor condenses in the crack although the air outside is below saturation. And the crack remembers whether it was full.

## [waxy] Make the walls waxy

Predict first: which pull of the wall makes the crack fill exactly at $P/P_0=1$, if you go by equal cost? What happens for a weaker pull?

### Solution

With a pull of $0.5$ bonds the wall has no preference, and the costs are equal at $P/P_0=1$. With $0.2$ bonds the equal point moves to $1.08$. At saturation the crack prefers to stay dry. Liquid that is stable outside evaporates inside. This is capillary evaporation.

## [program] Let an AI write it

A spreadsheet with fixed columns is clumsy. Ask an AI for a program that finds the surface tension at any temperature. Before you run it, write down one result that you know without any program.

If you do not use an AI, take [this program](../downloads/working-with-ai/layers_at_an_edge.py). It was written for this workbook.

### Hint: A case you can count

What must the tension be when the liquid is very cold?

### Solution

A brief could read:

> Write a short Python program for a lattice gas in layers with mean-field attraction. Each site has four neighbors in its layer and one in each adjacent layer. Energies are in bonds, and the critical temperature is 1.5 bonds. Start from a sharp step between liquid and vapor at coexistence, repeat x = 1/(1+exp(-u/kT)) until nothing changes, and print the surface tension per site. Ask me about anything that I left open.

The known case is $0.5$ bonds per place near zero temperature. Your spreadsheet gives a second test: $0.237$ at $0.7$. If the program gives $0.474$, it has counted each bond twice.

## [missed] What the test cannot notice

Suppose the program uses *five* neighbors in the layer instead of four. The tension in the cold still comes out as $0.5$. Why? Which question would expose the mistake?

### Solution

In the cold a cut breaks only bonds *between* layers. Bonds inside a layer do not appear, so their number does not matter. Ask: "At which temperature does the edge disappear?" With five neighbors in the layer and one on each side, it disappears at $7/4=1.75$ bonds instead of $1.5$. A test in the cold cannot see an error that only matters when it is warm.

## [close] Close everything

Close the spreadsheet, the AI, and this page. In five sentences, explain why the edge of a liquid is not sharp, and why its surface tension falls on heating. Then predict: a liquid has the same critical temperature as another one, but its molecules attract each other over a longer distance. Which one has the thicker edge?

### Solution

A complete explanation says that a sharp edge breaks many bonds and leaves no freedom, that mixing a few layers buys freedom for a small loss of bonds, and that warmth raises the value of freedom and makes liquid and vapor more alike.

Longer reach means that a molecule feels the average over more layers. It notices the change later, so the edge is thicker.
