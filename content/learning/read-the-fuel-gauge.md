---
{
  "title": "Read the fuel gauge",
  "description": "Design problem: tell the driver how far the car will go, for two batteries of which one keeps its secret.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Batteries and fuel cells",
  "objectives": [
    "Turn an error of the voltage into an error of the charge.",
    "Combine two imperfect measurements into a useful one."
  ],
  "prerequisites": [
    "The voltage of an electrode with sites."
  ],
  "concepts": [
    "insertion-voltage",
    "flat-voltage"
  ],
  "labs": [
    "fill-the-electrode"
  ],
  "checks": {
    "slope": [
      {
        "id": "oxide-error",
        "label": "Error for the oxide (percent of a full filling) · Absolute tolerance 0.06",
        "target": 0.38,
        "abs_tol": 0.06,
        "rel_tol": 0,
        "feedback": "Divide 0.005 V by the slope between the two rows around x = 0.5."
      }
    ],
    "count": [
      {
        "id": "drift",
        "label": "Days until the count is wrong by 5% · Absolute tolerance 1",
        "target": 20,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "The error of the count is 0.25% of a full battery each day."
      }
    ]
  }
}
---

You build the instrument that tells a driver how much charge is left. The company sells the same car with two batteries. One has the oxide of nickel, manganese, and cobalt. The other has iron phosphate, which is cheaper and lives longer. Drivers complain only about one of them. Which one, and what do you do?

## [guess] First thoughts

You can measure the voltage, the current, the temperature, and the time. Which would you use for the gauge? What could go wrong with each?

{{notebook:guess|My first design}}

### Solution

Most people begin with the voltage, because it is one number at one moment. The next part shows how far this goes.

## [model] Two solids

Fit both materials with the experiment. Write down the attraction between neighbors for each, and the usual distance to the data.

{{experiment:fill-the-electrode}}

### Solution

For the oxide, a middle voltage near $3.98\,\mathrm V$ and $-50\,\mathrm{kJ/mol}$ give a distance of $25\,\mathrm{mV}$. For iron phosphate, $3.4\,\mathrm V$ and anything clearly above $2RT=5\,\mathrm{kJ/mol}$ gives a plateau. Notice that the plateau does not tell you *how large* the attraction is. Only the ends do.

## [slope] From millivolts to percent

Your voltmeter is good to $5\,\mathrm{mV}$. These are resting voltages.

| Filled share | Oxide (V) | Iron phosphate (V) |
|---:|---:|---:|
| $0.45$ | $4.029$ | $3.399$ |
| $0.51$ | $3.964$ | $3.397$ |
| $0.56$ | $3.883$ | $3.396$ |

How uncertain is the filled share near one half, for each battery?

### Solution

For the oxide the voltage falls by $0.146\,\mathrm V$ over $0.11$, a slope of $1.33\,\mathrm V$. So $5\,\mathrm{mV}$ mean $0.4\%$. For iron phosphate it falls by $0.002\,\mathrm V$ (more precisely $0.0022$), a slope of $0.02\,\mathrm V$. So $5\,\mathrm{mV}$ mean $25\%$. The drivers with iron phosphate complain, and they are right.

## [count] Count instead

You can also count the charge: current times time. Your sensor has an error of $0.1\,\mathrm A$ that you cannot remove, always in the same direction. The battery holds $200\,\mathrm{Ah}$, and the car is awake for 5 hours a day. After how many days is the count wrong by 5%?

### Solution

Each day the count is wrong by $0.5\,\mathrm{Ah}$, or $0.25\%$ of $200\,\mathrm{Ah}$. After 20 days it is wrong by 5%. The count is excellent for a day and useless after a season. The voltage has just the opposite character. It is poor, but it does not get worse.

## [design] Put them together

Design a gauge for the iron phosphate battery. Say when you trust the count, when you trust the voltage, and what you ask from the driver. The voltage of the full battery rises steeply at the very end of charging.

{{notebook:design|My gauge}}

### Hint: Look at the ends

A flat line is only flat in the middle. At a filled share near zero or one, the slope is large.

### Solution

Count the charge all the time. Whenever the battery comes near one of its ends, use the voltage to set the count right. The simplest rule asks the driver to charge the battery to 100% once in a week or two. Many makers of cars with iron phosphate give this advice, and now you know the thermodynamic reason for it.

A weekly correction keeps the error of the count below 2%. For the oxide you can correct at any time, whenever the car has rested.

## [attack] Three attacks

1. The weather is cold, and the driver has just stopped after a fast trip. Why is the voltage not the resting voltage?
2. Your colleague suggests mixing a little graphite-like material with steps into the electrode. What would it do for the gauge?
3. The battery is five years old and holds only $160\,\mathrm{Ah}$. What does your gauge show?

{{notebook:attack|My replies}}

### Solution

1. The ions near the surface of each grain are ahead of those inside, and the resistance adds its own voltage. You must wait, and longer when it is cold, because the ions move slowly.
2. Each step is a mark on the scale. At a step the slope is large, and the count can be corrected in the middle of the range. In a real battery the graphite of the other electrode does have such steps, so they already help a little.
3. If it still divides by $200$, it promises too much. The gauge must learn the size too. A trip from one end to the other, counted once, gives it.

## [close] Close everything

Explain why the *better* battery, with its constant voltage, has the worse fuel gauge. Use the picture of boiling water.

### Solution

While water boils, the thermometer stays at the same mark. It cannot tell you how much water is left. In iron phosphate two solids exist side by side, and lithium goes from one to the other at a constant chemical potential. The voltmeter is a thermometer for lithium, and it stays at its mark until one of the two is gone.
