---
{
  "title": "Fresh water from the sea",
  "description": "Ask how much work it takes to unmix seawater, and let a freezing sea decide between two answers.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Estimate osmotic pressure and the least work of desalination.",
    "Use an independent measurement to test a calculation."
  ],
  "prerequisites": [
    "Chemical potential and ideal mixing."
  ],
  "concepts": [
    "testing-an-ai",
    "osmotic-pressure",
    "minimum-work-of-separation"
  ],
  "labs": [
    "strangers-in-a-crowd"
  ],
  "checks": {
    "known": [
      {
        "id": "sugar-pressure",
        "label": "Osmotic pressure of the sugar solution (bar) · Absolute tolerance 0.06",
        "target": 2.53,
        "abs_tol": 0.06,
        "rel_tol": 0,
        "feedback": "c = 35/342.3 mol/L. Then multiply by RT = 24.8 L bar/mol at 298 K."
      }
    ],
    "freeze": [
      {
        "id": "freezing-of-molecules",
        "label": "Freezing point lowered by 0.62 mol/kg (K) · Absolute tolerance 0.02",
        "target": 1.15,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Water loses 1.86 K for each mole of particles per kilogram."
      }
    ],
    "repair": [
      {
        "id": "work-at-half",
        "label": "Least work at 50% recovery (kWh/m³) · Absolute tolerance 0.03",
        "target": 1.14,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "The work per cubic meter doubles when the number of particles doubles."
      }
    ]
  }
}
---

Salt dissolves in water by itself. To get the fresh water back you have to pay. How much, at the very least? Pumps, membranes, and money come later. First ask what nature charges.

For a reading, take [Dilute solutions](../concepts/dilute-solutions.html). If you do not use an AI, take [this program](../downloads/working-with-ai/fresh_water.py). It was written for this workbook.

## [guess] Guess first

You press water through a membrane that holds back the salt. How hard do you have to push on seawater before the first fresh water appears: as hard as in a bicycle tire (about $5\,\mathrm{bar}$), or ten or a hundred times harder? Give a reason.

### Solution

Keep the number. The dissolved particles make the water less eager to leave, because water has more arrangements when strangers are among it. You have to push until this gain is paid back.

## [known] Sugar by hand

A liter holds $35\,\mathrm g$ of sugar, with a molar mass of $342.3\,\mathrm{g/mol}$. Dilute strangers push like a gas, $\Pi=cRT$. Calculate the osmotic pressure at $298\,\mathrm K$.

### Solution

$c=0.102\,\mathrm{mol/L}$ and $RT=24.8\,\mathrm{L\,bar/mol}$, so $\Pi=2.5\,\mathrm{bar}$. The law counts strangers and does not ask who they are.

## [brief] Write the brief

Ask an AI for a program that gives the osmotic pressure and the least work for a cubic meter of fresh water. As water leaves, the brine becomes saltier. What must you say about that?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. A solution holds 35 g/L of a dissolved substance at 298 K. Treat it as dilute. Calculate the osmotic pressure. Then calculate the least work, in kWh per cubic meter of fresh water, when a share r of the water is recovered and the remaining solution becomes more concentrated all the time. Print the results for sugar (342.3 g/mol) and for table salt (58.44 g/mol), and the work for r = 0, 25, 50, and 75 percent. Before you write it, list what my description leaves open.

## [run] Run it

The supplied program gives $2.5\,\mathrm{bar}$ for sugar. For the same mass of salt it gives $14.8\,\mathrm{bar}$, and this work:

| Recovered share | $0\%$ | $25\%$ | $50\%$ | $75\%$ |
|---|---|---|---|---|
| Least work (kWh/m³) | $0.41$ | $0.47$ | $0.57$ | $0.76$ |

Test the first entry by hand. Pressing one cubic meter through the membrane at pressure $\Pi$ costs $\Pi\times1\,\mathrm{m^3}$. Do you accept the table?

### Solution

$14.8\times10^5\,\mathrm{Pa}\times1\,\mathrm{m^3}=1.48\,\mathrm{MJ}=0.41\,\mathrm{kWh}$. The entry follows from the pressure, and sugar agrees with your value. The work grows with recovery, as it should. The program is consistent. But is salt like sugar?

## [freeze] Let the sea decide

The same strangers also stop water from freezing. Each mole of particles per kilogram of water lowers the freezing point by $1.86\,\mathrm K$. Seawater has $0.62\,\mathrm{mol}$ of salt per kilogram of water, if we count it as table salt. Which freezing point do you expect? Seawater really freezes near $-1.9\,^\circ\mathrm C$.

### Solution

With $0.62\,\mathrm{mol}$ of particles the freezing point falls by only $1.15\,\mathrm K$. The sea says $1.9$. There are more strangers in the water than the program has counted.

Table salt falls apart into two ions. With $1.24\,\mathrm{mol}$ of particles we expect $2.3\,\mathrm K$. This is a little too much, for two reasons. The ions attract each other and are not quite independent, and some of the ions in the sea are heavier than those of table salt, so $35\,\mathrm g$ contain fewer of them.

**Sugar could not notice this.** It does not fall apart, so the test passed.

## [repair] Repair it

Correct the program for two ions per unit of salt. What are the osmotic pressure and the least work at $50\%$ recovery?

### Solution

The pressure doubles to $29.7\,\mathrm{bar}$, and all works double, so the last question gives $1.14\,\mathrm{kWh/m^3}$. With the measured amount of ions in real seawater, about $1.1\,\mathrm{mol}$ per liter, the values are $27\,\mathrm{bar}$ and $1.05\,\mathrm{kWh/m^3}$. Modern plants need [about $3$ to $4.5$](../concepts/dilute-solutions.html#worked-example-fresh-water-from-the-sea).

With the wrong value you would have built a pump for $20\,\mathrm{bar}$, and not one drop of fresh water would have come out.

## [rival] A rival explanation

A classmate says: "Salt lowers the freezing point more than sugar because it holds the water more tightly." Which experiment decides between holding and counting?

### Hint: Choose a different stranger

What would each story say about a salt that falls apart into three ions? What about a sticky molecule that stays whole?

### Solution

Compare at equal numbers of dissolved units in very dilute solutions. Calcium chloride gives three ions, and the effect approaches three times that of sugar. Urea and alcohol hold water with different strengths, but they stay whole, and both act like sugar. Counting explains all of them. Holding becomes visible only when the solution is no longer dilute.

## [question] Ask well

Suppose an AI had given you $14.8\,\mathrm{bar}$ for seawater. Which question would lead it to the mistake?

### Solution

For example: "How many independent particles are there in a liter, and how do you know?" Or: "Which freezing point does your solution have?" The second is better, because it can be compared with a real sea.

## [close] Close everything

Close the AI and this page. In five sentences, explain why unmixing costs work although mixing released no energy. Then predict: a plant recovers $50\%$ of the water with one pump that must push hard enough for the *final* brine from the beginning. How does its work compare with the least work?

### Hint: The last drop

At $50\%$ recovery the brine is twice as salty.

### Solution

The pump pushes with $2\Pi$ all the time, so it needs $2\Pi$ per cubic meter in place of $2\ln2\,\Pi=1.39\,\Pi$. That is $44\%$ more, even with a perfect pump and a perfect membrane. The early water would have needed less pressure. Pumping in stages wins part of this back.

A complete explanation says that water gains arrangements among strangers, that removing it gives this gain up, and that only the number of independent strangers counts as long as they are few.
