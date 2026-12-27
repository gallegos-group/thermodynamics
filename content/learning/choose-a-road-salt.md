---
{
  "title": "Choose a road salt",
  "description": "Design problem: keep a bridge free of ice at three temperatures, and find out why the strongest salt is not always the best.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Freezing and dissolving",
  "objectives": [
    "Read the mass of salt that a road needs from a freezing curve.",
    "Compare a choice by mass, by reach, and by the heat it takes."
  ],
  "prerequisites": [
    "Freezing-point depression and the eutectic."
  ],
  "concepts": [
    "ideal-solubility",
    "eutectic-point",
    "osmotic-pressure"
  ],
  "labs": [
    "keep-the-road-wet"
  ],
  "checks": {
    "count": [
      {
        "id": "salt-by-count",
        "label": "Table salt for 1 kg of water at −10 °C, by counting ions (g) · Absolute tolerance 6",
        "target": 166,
        "abs_tol": 6,
        "rel_tol": 0,
        "feedback": "Let the freezing point be −10 °C. Then solve for the mass share w and calculate 1000 w/(1 − w)."
      }
    ],
    "real": [
      {
        "id": "calcium-cold",
        "label": "Calcium chloride for 1 kg of water at −20 °C, from the measured curve (g) · Absolute tolerance 10",
        "target": 265,
        "abs_tol": 10,
        "rel_tol": 0,
        "feedback": "Read w between 20% and 22%, then calculate 1000 w/(1 − w)."
      }
    ],
    "heat": [
      {
        "id": "road-cooling",
        "label": "Cooling of the top 5 cm of the road (K) · Absolute tolerance 0.2",
        "target": 3.2,
        "abs_tol": 0.2,
        "rel_tol": 0,
        "feedback": "The heat of melting for 1 m² is shared by 0.05 m³ of concrete."
      }
    ]
  }
}
---

You are responsible for a bridge. In the morning a layer of ice lies on it, about one millimeter thick. That is close to $1\,\mathrm{kg}$ of ice on each square meter. The weather report gives $-5\,^\circ\mathrm C$ for Monday, $-10$ for Tuesday, and $-20$ for Wednesday. In your shed are table salt, calcium chloride, and ethylene glycol. What do you spread?

## [guess] Who works hardest?

One gram of each is thrown into a kilogram of water. Rank the three by the number of particles they give. Molar masses are $58.4$, $111$, and $62.1\,\mathrm{g/mol}$. Then guess whether the same ranking holds at $-20\,^\circ\mathrm C$.

{{notebook:guess|My ranking, warm and cold}}

### Solution

Particles for each gram: table salt $2/58.4=0.034\,\mathrm{mol}$, calcium chloride $3/111=0.027$, glycol $1/62.1=0.016$. By counting, table salt wins, and it is also the cheapest of the three. Keep your second guess until you have seen the data.

## [count] Count your way to Tuesday

To melt *all* the ice at $-10\,^\circ\mathrm C$, the brine must have a freezing point of $-10$ or less when all the water is in it. Use the experiment with no kept water and find how many grams of table salt you need for each kilogram of water.

{{experiment:keep-the-road-wet}}

### Hint: By hand

At the freezing point $\ln x=-\dfrac{6010}{8.314}\left(\dfrac1{263.15}-\dfrac1{273.15}\right)=-0.1006$. So $x=0.904$ is the share of water among all particles.

### Solution

For each mole of water there are $0.0958/0.904=0.1058$ moles of ions, or $0.0529$ moles of salt. A kilogram of water holds $55.5\,\mathrm{mol}$. So you need $2.94\,\mathrm{mol}$ or about $171\,\mathrm g$. The experiment uses slightly rounded molar masses and gives $166$.

## [real] Now use the measured curves

Read the measured points for all three days, and fill the table: grams for each kilogram of ice.

| | $-5\,^\circ\mathrm C$ | $-10\,^\circ\mathrm C$ | $-20\,^\circ\mathrm C$ |
|---|---:|---:|---:|
| Table salt | | | |
| Calcium chloride | | | |
| Glycol | | | |

{{notebook:real|My table}}

### Solution

| | $-5\,^\circ\mathrm C$ | $-10\,^\circ\mathrm C$ | $-20\,^\circ\mathrm C$ |
|---|---:|---:|---:|
| Table salt | $86$ | $164$ | $292$ |
| Calcium chloride | $99$ | $164$ | $265$ |
| Glycol | $162$ | $305$ | $567$ |

On Monday table salt needs the smallest mass. On Tuesday the two are equal. On Wednesday calcium chloride is ahead, and table salt has almost reached the end of its power at $-21\,^\circ\mathrm C$. The ranking by counting is overturned. If you believed the count, you would have ordered $440\,\mathrm g$ of calcium chloride for Wednesday, almost twice too much.

## [heat] The hidden bill

Melting takes heat, $334\,\mathrm{kJ}$ for the kilogram on each square meter. Salt does not supply it. Suppose that all of it comes from the top $5\,\mathrm{cm}$ of the bridge, and take $2.1\,\mathrm{MJ}$ for a cubic meter of concrete and one kelvin. How much does the road cool? What does this do to your plan for Tuesday?

### Solution

$334/(2100\times0.05)=3.2\,\mathrm K$. The road falls from $-10$ to about $-13\,^\circ\mathrm C$, unless the sun or the ground replaces the heat. At $-13$ table salt needs about $205\,\mathrm g$, not $164$.

This surprises many people. **Salt does not warm the ice. It lets the ice melt at the cost of its own temperature.** The makers of ice cream used this for centuries. A bridge is worse off than a road on the ground, because cold air passes below it.

## [reduce] Must you melt everything?

You are only allowed $20\,\mathrm g$ of salt for each square meter, because the river below should stay fresh. How much of the ice melts on Monday, and how much on Tuesday? Why do road crews still find this useful? When should they spread it?

{{notebook:reduce|My plan with 20 grams}}

### Hint: Use the same curve

The ice melts until the brine has reached the concentration that belongs to the temperature. For Monday $20\,\mathrm g$ can hold $20/86\,\mathrm{kg}$ of water.

### Solution

On Monday $230\,\mathrm g$ melt, almost a quarter. On Tuesday $120\,\mathrm g$. That is far from all. But a thin layer of brine between ice and road breaks the bond, and the plow removes the rest. It works best if the brine is there *before* the snow. Then it does not have to melt its way down.

## [attack] Try to break your recommendation

Which two of these would change your choice, and in which direction? New snow falls during the day. The forecast is wrong by 5 kelvin. Chloride attacks the steel in the bridge. Calcium chloride gives off heat when it dissolves.

{{notebook:attack|The weakest point of my plan}}

### Solution

There is no single answer. Some points to compare with yours:

- New snow dilutes the brine, and its freezing point rises. It may *freeze again* and be smoother than before. So a plan needs a second round.
- If Tuesday turns out to be $-15$, table salt still works but needs about $230\,\mathrm g$. If Wednesday is $-25$, only calcium chloride is left.
- Both salts bring chloride, at equal mass almost the same amount. Glycol has none, but it is a poison for animals and takes oxygen from the river when it decays.
- The heat of dissolving helps at the start, when the salt has to make its first drop of brine.

A defensible plan is table salt on Monday and Tuesday, spread early and thinly, and calcium chloride on Wednesday. Yours may differ if you say what it rests on.

## [close] Close everything

Explain to somebody at the breakfast table why salt melts ice, why it makes the ice *colder*, and why it stops working at some temperature. Do not use the word "lower" for the freezing point without saying why.

### Solution

Water molecules leave the ice as often as before. Fewer return, because salt takes some of the places in the liquid. So ice melts. Melting takes heat, and if nobody brings it, the mixture cools itself. This goes on until fewer leave the colder ice and the two flows are equal. If the brine is so strong that salt crystals appear beside the ice, more salt cannot enter the liquid, and the game is over.
