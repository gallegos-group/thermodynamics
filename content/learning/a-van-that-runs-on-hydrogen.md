---
{
  "title": "A van that runs on hydrogen",
  "description": "Design problem: choose the size of a fuel cell for a delivery van, and compare it with an engine that burns the same hydrogen.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Batteries and fuel cells",
  "objectives": [
    "Size a stack of cells from a voltage and a power.",
    "Judge an efficiency at the load that is really used."
  ],
  "prerequisites": [
    "The three losses of a fuel cell."
  ],
  "concepts": [
    "fuel-cell-losses",
    "reversible-cell-voltage"
  ],
  "labs": [
    "hurry-the-cell",
    "burn-or-wire"
  ],
  "checks": {
    "size": [
      {
        "id": "area",
        "label": "Cell area for a full power of 88 kW at 0.7 V (m²) · Absolute tolerance 0.6",
        "target": 13.1,
        "abs_tol": 0.6,
        "rel_tol": 0,
        "feedback": "Read the power for each cm² at 0.7 V, then divide."
      }
    ],
    "day": [
      {
        "id": "hydrogen",
        "label": "Hydrogen for one day with this stack (kg) · Absolute tolerance 0.25",
        "target": 6.2,
        "abs_tol": 0.25,
        "rel_tol": 0,
        "feedback": "The voltage at a quarter of the full power is 0.805 V. Divide it by 1.253 V to get the efficiency."
      }
    ]
  }
}
---

A delivery van drives through a city for six hours a day. It needs $80\,\mathrm{kW}$ on a hill, and $20\,\mathrm{kW}$ on average. You may put a fuel cell or an engine under the hood. Both use hydrogen from the same tank. The compressor and the pumps of the fuel cell take another tenth of the power, so the cells must give $88\,\mathrm{kW}$ at most and $22\,\mathrm{kW}$ on average.

## [guess] What will decide?

Which of these will matter most for the size of the cell: the hydrogen bill, the price of the cells, or something else?

{{notebook:guess|My guess}}

### Solution

Keep your guess. The answer at the end is a surprise for many people.

## [size] A first stack

Run the cells at $0.7\,\mathrm V$ when the van needs its full power. Find the current and the power for each square centimeter. How large is the total area? If one cell has $300\,\mathrm{cm^2}$, how many cells are in the stack, and what is its voltage?

{{experiment:hurry-the-cell}}

### Solution

At $0.7\,\mathrm V$ the cell gives $0.96\,\mathrm{A/cm^2}$ and $0.674\,\mathrm{W/cm^2}$. So $88\,000/0.674=131\,000\,\mathrm{cm^2}=13\,\mathrm{m^2}$, the floor of a small room. It becomes 435 cells, each a millimeter or two thick. In a row they give about $305\,\mathrm V$.

## [day] One day in the city

On average the van needs a quarter of the full power. Now the cell runs at $0.805\,\mathrm V$. What is its efficiency, counted with water as vapor? How much hydrogen does the van need in six hours? One kilogram gives $33.3\,\mathrm{kWh}$ when it burns to vapor.

### Hint: Efficiency from a voltage

The heat of burning corresponds to $241.8/(2\times96.485)=1.253\,\mathrm V$.

### Solution

The efficiency is $0.805/1.253=64\%$. The cells deliver $22\times6=132\,\mathrm{kWh}$, so they need $132/0.642=205\,\mathrm{kWh}$ or $6.2\,\mathrm{kg}$ of hydrogen.

## [choose] Large or small?

Repeat the calculation for other voltages at full power. Here is a table to check yourself.

| Voltage at full power (V) | Area (m²) | Hydrogen a day (kg) | Waste heat at full power (kW) |
|---:|---:|---:|---:|
| $0.80$ | $47$ | $5.8$ | $50$ |
| $0.75$ | $21$ | $6.0$ | $59$ |
| $0.70$ | $13$ | $6.2$ | $70$ |
| $0.65$ | $9.7$ | $6.3$ | $82$ |
| $0.60$ | $8.1$ | $6.4$ | $96$ |

Choose one line and defend it.

{{notebook:choose|My choice, and my reasons}}

### Solution

The area falls by a factor of six from the first line to the last, and the hydrogen changes only by 10%. The van spends its day at low load, where every stack is good. So the hydrogen bill does *not* ask for a large stack.

What stops you from going to $0.6\,\mathrm V$? The last column. The waste heat almost doubles. An engine sends much of its heat out with the hot exhaust. A fuel cell at $80\,^\circ\mathrm C$ must give nearly all of it to a radiator that is only 40 or 50 kelvin warmer than the summer air. **The radiator decides.** This is why makers of cells choose something near $0.65$ to $0.7\,\mathrm V$ at full power.

## [engine] The rival

An engine that burns the same hydrogen turns perhaps 40% of the heat into work at its best point. This is our assumption, and you may change it. Assume first that it holds this value all day. How much hydrogen does it need for $20\,\mathrm{kW}$ over six hours? Then ask what really happens at a quarter of the load.

### Solution

$20\times6=120\,\mathrm{kWh}$, divided by $0.40$, is $300\,\mathrm{kWh}$ or $9.0\,\mathrm{kg}$. The fuel cell needs $6.2$. At a quarter of the load an engine is worse than at its best point, because friction does not become smaller. So the real difference is larger.

## [attack] Speak for the engine

Take the other side. Find the kind of vehicle for which the engine is the better choice, and say which column of your calculation changes.

{{notebook:attack|My case for the engine}}

### Hint: Change the load

Suppose the vehicle runs at 70% of its full power, all day.

### Solution

A heavy truck on a long road runs near its full power for hours. There the fuel cell sits at low voltage, needs a huge radiator, and wears out faster, while the engine is close to its best point. [Engine developers argue](https://ww2.arb.ca.gov/sites/default/files/2023-12/231128swripres.pdf) that the two are then about equal. The engine is also cheaper and accepts less pure hydrogen. Against it speaks that a hot flame makes nitrogen oxides from air.

So the question "which one is more efficient?" has no answer without the load. For the van in the city, the cell wins clearly.

## [close] Close everything

Explain in a few sentences why an engine and a fuel cell react in opposite ways to a gentle driver. Then name the assumption in this design that you would test first.

### Solution

In a cell the losses grow with the current. A gentle driver asks for little current, so little is lost. In an engine a large part of the loss is friction, which is there even when little is asked. A gentle driver wastes most of the fuel on it.

Good candidates for a test: the voltage curve of a *used* cell after some thousand hours, the real power profile of a van over a day, and the temperature of the air on the hottest day.
