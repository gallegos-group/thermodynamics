---
{
  "title": "Find the leak",
  "description": "A consultant wants to repair the wrong machine. Follow the entropy through a power plant and argue against an AI.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Distinguish the energy that leaves a plant from the work that is lost.",
    "Find where a process destroys its chance to do work."
  ],
  "prerequisites": [
    "Entropy balances and the steam cycle."
  ],
  "concepts": [
    "testing-an-ai",
    "exergy"
  ],
  "labs": [
    "steam-power-cycle",
    "engine-irreversibility-budget"
  ],
  "checks": {
    "known": [
      {
        "id": "worth-of-heat",
        "label": "Most work from 3200 kJ at 1500 K (kJ) · Absolute tolerance 8",
        "target": 2564,
        "abs_tol": 8,
        "rel_tol": 0,
        "feedback": "Multiply by 1 − 298/1500."
      }
    ],
    "audit": [
      {
        "id": "boiler-loss",
        "label": "Work lost in the boiler (kJ/kg) · Absolute tolerance 8",
        "target": 1175,
        "abs_tol": 8,
        "rel_tol": 0,
        "feedback": "The entropy created is 6.0774 − 3199.6/1500. Multiply it by 298 K."
      }
    ]
  }
}
---

A power plant sends two thirds of its energy into a river. That looks like a scandal, and a leak that somebody should close. But energy is never lost. So what exactly do we lose, and where?

For a reading, take [Lost work and the price of separation](../concepts/lost-work-and-separation.html). If you do not use an AI, [this program](../downloads/working-with-ai/plant_audit.py) does the sums. It was written for this workbook.

The plant is the one from [Numbers from memory](numbers-from-memory.html), now with a real turbine. All values are for one kilogram of steam.

| Before the | $h$ (kJ/kg) | $s$ (kJ/(kg K)) |
|---|---|---|
| pump | $191.8$ | $0.6492$ |
| boiler | $199.9$ | $0.6492$ |
| turbine | $3399.5$ | $6.7266$ |
| condenser | $2320.6$ | $7.3235$ |

The hot gas in the boiler stands for a source at $1500\,\mathrm K$, and the river has $298\,\mathrm K$.

## [guess] Guess first

You may improve one of the four machines. Which one wastes the most: pump, boiler, turbine, or condenser? Give a reason.

### Solution

Keep your choice. Most people name the condenser, because that is where the heat leaves.

## [read] Read the report

This report was written for the workbook, in the style of a confident consultant.

> The boiler supplies 3200 kJ per kilogram of steam. The condenser rejects 2129 kJ, or 67 percent, to the river. All other losses are small in comparison. The condenser is therefore the main source of inefficiency. We recommend investing in the condenser. Recovering only half of the rejected heat would double the output of the plant.

Check the numbers. Then mark the sentence where the reasoning breaks.

### Hint: How good is this heat?

At which temperature does the heat leave the condenser? What could a perfect engine make of it?

### Solution

The numbers are right. $2320.6-191.8=2129$, which is $67\%$ of $3200$. The break comes with "therefore". The heat leaves at $319\,\mathrm K$, only $21$ degrees above the river. A perfect engine could turn $1-298/319=6.6\%$ of it into work, or $140\,\mathrm{kJ}$. The report counts joules as if all of them were equally useful.

## [known] What is the heat worth?

How much work could a perfect machine make from the $3200\,\mathrm{kJ}$ that the hot gas gives at $1500\,\mathrm K$?

### Solution

$3200\times(1-298/1500)=2564\,\mathrm{kJ}$. The plant delivers $1071\,\mathrm{kJ}$. The missing $1493\,\mathrm{kJ}$ are the true loss, and every one of them was lost in some machine.

## [audit] Follow the entropy

Each machine that creates the entropy $S_{\rm gen}$ loses the work $T_0S_{\rm gen}$, with $T_0=298\,\mathrm K$. Calculate this for the boiler. Then ask an AI, or the program, for the other three, and test the sum.

### Hint: The boiler

The water gains $6.7266-0.6492$. The hot gas loses the heat divided by $1500\,\mathrm K$.

### Solution

The boiler creates $6.0774-3199.6/1500=3.944\,\mathrm{kJ/(kg\,K)}$ and loses $1175\,\mathrm{kJ}$.

| Machine | Energy that leaves (kJ) | Work lost (kJ) |
|---|---|---|
| Pump | $0$ | $0$ |
| Boiler | $0$ | $1175$ |
| Turbine | $0$ | $178$ |
| Condenser | $2129$ | $140$ |
| Sum | $2129$ | $1493$ |

The sum agrees with the missing work. **The machine from which no energy escapes destroys the most.** In the boiler, heat falls from a flame at $1500\,\mathrm K$ to water at about $526\,\mathrm K$ and does nothing on the way.

## [debate] Argue with an AI

Ask an AI to defend the condenser. What do you tell it, so that the debate teaches you something?

### Solution

A brief could be:

> Play a consultant who is convinced that the condenser of this power plant is the main problem, because it rejects 67 percent of the energy. Defend this view with the strongest honest arguments you can find, one at a time, and answer my replies. Never invent data. After five rounds, leave the role, say which of my arguments was the weakest and why, and tell me what a fair consultant would say.

Look for these arguments. "If we cool the condenser more, the plant gains." True, but at most $140\,\mathrm{kJ}$ are there to be won. "The heat could warm houses." Also true, and a good idea. It does not make more electricity. It uses heat that is worth little as work and a lot in a cold house.

The debate is useful because you have to find the reason yourself, and somebody pushes back.

## [advice] Your own advice

Which changes attack the big loss? Name two, and say for each what stands in the way.

### Solution

The boiler loses because the fire is much hotter than the water. So raise the temperature at which the water takes up its heat.

- **Hotter steam at higher pressure.** The steel must withstand it.
- **Warm the water with steam taken from the turbine** before it enters the boiler. Cold water then never meets the fire. This costs more machines.
- **Let the hot gas drive its own turbine first**, and boil water with what is left. Such combined plants pass $60\%$. They need a clean fuel.

What the audit does not tell you is the price. It shows where something can be won, and not whether it is worth it.

## [close] Close everything

Close the AI, the program, and this page. In five sentences, explain to the consultant why the largest flow of energy is not the largest loss. Then predict: you heat a room at $293\,\mathrm K$ with an electric heater while it is $273\,\mathrm K$ outside. No energy escapes the heater. How much of the work is lost?

### Solution

A perfect heat pump would need only $1-273/293=6.8\%$ of the electricity. The heater wastes $93\%$ of the work and not one joule of energy.

A complete explanation says that energy is conserved, that heat near the temperature of the river can do little work, and that something is lost wherever heat falls to a lower temperature without driving anything.
