---
{
  "title": "Numbers from memory",
  "description": "A steam table looks smooth and contains two slips. Thermodynamics finds them without another table.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Test property data with relations that any substance must obey.",
    "Calculate a simple steam power plant from tested data."
  ],
  "prerequisites": [
    "Entropy, enthalpy, and vapor pressure."
  ],
  "concepts": [
    "testing-an-ai",
    "steam-tables",
    "rankine-cycle"
  ],
  "labs": [
    "steam-power-cycle"
  ],
  "checks": {
    "known": [
      {
        "id": "water-300",
        "label": "Heat divided by temperature at 300 K (kJ/(kg K)) · Absolute tolerance 0.005",
        "target": 8.124,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Divide 2437.3 by 300."
      }
    ],
    "find": [
      {
        "id": "right-heat",
        "label": "Correct heat of vaporization at 350 K (kJ/kg) · Absolute tolerance 2",
        "target": 2315.9,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "Multiply the temperature by the entropy of vaporization."
      }
    ],
    "plant": [
      {
        "id": "plant-efficiency",
        "label": "Efficiency of the ideal plant (%) · Absolute tolerance 0.3",
        "target": 39.4,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Find the vapor share from the entropy, then the enthalpy after the turbine."
      }
    ]
  }
}
---

Power plants turn boiling water into electricity. To design one you need numbers: how much heat boils a kilogram of water, how much room the steam takes, how much entropy it carries. An AI will give you such numbers from memory, neatly and at once. Some may be slightly wrong, and they will look exactly like the right ones.

You need not trust or distrust them. You can test them. For a reading, take [how to read a property table](../concepts/energy-carried-by-flow.html#reading-a-property-table) and [the steam cycle](../concepts/power-and-cold.html#the-steam-cycle). The table below and [this program](../downloads/working-with-ai/steam_plant.py) were written for this workbook. Two slips were planted in the table.

## [guess] Guess first

Water is heated from $300$ to $500\,\mathrm K$, always boiling. Which of these rise and which fall: the pressure, the volume of a kilogram of steam, the heat of vaporization? Give a reason with molecules for each.

### Solution

The pressure rises steeply, because more molecules have enough energy to leave. The volume falls, because the vapor becomes crowded. The heat of vaporization falls, because liquid and vapor become more alike, and at the critical point there is no difference left.

## [table] Look at the table

| $T$ (K) | $P$ (kPa) | Volume of vapor $v$ (m³/kg) | Heat $\Delta h$ (kJ/kg) | Entropy $\Delta s$ (kJ/(kg K)) |
|---|---|---|---|---|
| $300$ | $3.537$ | $39.08$ | $2437.3$ | $8.124$ |
| $350$ | $41.68$ | $3.842$ | $2351.9$ | $6.617$ |
| $400$ | $245.8$ | $0.7302$ | $2182.8$ | $5.457$ |
| $450$ | $832.2$ | $0.2078$ | $2025.2$ | $4.501$ |
| $500$ | $2639$ | $0.07576$ | $1827.0$ | $3.654$ |

Heat and entropy are those of vaporization. Do all columns behave as you predicted? Can you see the slips?

### Solution

All columns rise or fall as they should. Looking does not help. Both wrong numbers lie on the right side of their neighbors.

## [known] A relation that must hold

At its boiling point, liquid turns into vapor reversibly at constant temperature and pressure. What does this say about $\Delta h$ and $\Delta s$? Test it for $300\,\mathrm K$.

### Solution

The heat is $\Delta h$, and at constant temperature the entropy is this heat divided by $T$. So $\Delta h=T\Delta s$ for every substance. At $300\,\mathrm K$ we get $2437.3/300=8.124$. This row passes.

You did not need a better table. Two columns of the same table know the same fact, and they have to agree.

## [brief] Write the brief

Find two more relations that tie the columns together. Then ask an AI for a program that tests the table.

### Hint: Thin vapor

Steam at low pressure is almost an ideal gas. What should $Pv/(RT)$ be, with $R=0.4615\,\mathrm{kJ/(kg\,K)}$, and how should it change as the vapor becomes denser?

### Hint: Neighbors

The logarithm of the vapor pressure against $1/T$ is almost a straight line.

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. I will give you a table of boiling water with temperature, pressure, volume of the vapor, and heat and entropy of vaporization. Do not correct any number and do not replace any number from your memory. For each row print (1) Pv/(RT) with R = 0.4615 kJ/(kg K), (2) the heat divided by T times the entropy, and (3) the pressure divided by the value that a straight line of ln P against 1/T gives between the neighboring rows. Say which deviations each test would expect for correct data.

The second sentence matters. A helpful AI may repair your data silently, and then you test its memory and not your table.

## [find] Find the slips

The program prints this. Which two numbers are wrong? What should the wrong heat be?

| $T$ (K) | $Pv/(RT)$ | $\Delta h/(T\Delta s)$ | $P$ / $P$ from neighbors |
|---|---|---|---|
| $300$ | $0.998$ | $1.000$ | |
| $350$ | $0.991$ | $1.016$ | $1.044$ |
| $400$ | $0.972$ | $1.000$ | $1.095$ |
| $450$ | $0.833$ | $1.000$ | $0.906$ |
| $500$ | $0.866$ | $1.000$ | |

### Hint: One slip can disturb two rows

The test with the neighbors uses three rows at once.

### Solution

- **At $350\,\mathrm K$** heat and entropy disagree. $350\times6.617=2315.9$, and the table says $2351.9$. Two digits were exchanged.
- **At $450\,\mathrm K$** the vapor seems *less* ideal than at $500\,\mathrm K$, although it is thinner. So its pressure or its volume is wrong. The test with the neighbors blames the pressure: it is about $9\%$ too low. The row at $400\,\mathrm K$ looks suspicious in this test only because it was compared with the bad row. The correct pressure is $932.2\,\mathrm{kPa}$, and then $Pv/(RT)=0.933$.

The value $1.044$ at $350\,\mathrm K$ is no slip. The line is slightly curved, and the temperatures lie far apart. **Each test is blind to something.** The heat test could never see the wrong pressure.

## [plant] Now build the plant

Steam enters the turbine at $8\,\mathrm{MPa}$ and $773\,\mathrm K$ with $h=3399.5$ and $s=6.7266$. The condenser works at $10\,\mathrm{kPa}$ and $319.0\,\mathrm K$. There the liquid has $h=191.8$ and $s=0.6492$, and the vapor has $h=2583.9$ and $s=8.1488$ (kJ/kg and kJ/(kg K)). After the pump, $h=199.9$. First test the data of the condenser. Then find the efficiency for a turbine without losses.

### Hint: The end of the turbine

A perfect turbine keeps the entropy at $6.7266$. Which mixture of liquid and vapor has this entropy at $10\,\mathrm{kPa}$?

### Solution

The test: $(2583.9-191.8)/(8.1488-0.6492)=319.0\,\mathrm K$. It passes.

The share of vapor is $(6.7266-0.6492)/7.4996=0.810$, so $h=191.8+0.810\times2392.1=2130\,\mathrm{kJ/kg}$. The turbine delivers $1269$, the pump takes $8$, and the boiler gives $3200\,\mathrm{kJ/kg}$. The efficiency is $1261/3200=39.4\%$.

Another way to see it: the heat enters at an average temperature of $3199.6/6.0774=526\,\mathrm K$, and $1-319/526=39.4\%$. The flame may be very hot. What counts is the average temperature of the water.

## [question] Ask well

You need one property of a substance that you have never used. An AI gives you a number. What do you ask, and what do you do?

### Solution

For example: "Give me two other properties of the same state from which I can calculate this one, and name a source that I can open." Then calculate and open the source. If the source does not contain the number, you do not have a number. "Are you sure?" costs nothing and proves nothing.

## [close] Close everything

Close the AI and this page. In five sentences, explain how a table can be tested without a better table. Then predict: a real turbine has friction. Does the steam leave it wetter or drier than in the perfect one, and why is this no reason to be happy?

### Solution

Drier. Friction turns work that you wanted into energy of the steam. With $85\%$ of the perfect work the share of vapor is $0.89$ and not $0.81$, but the efficiency falls from $39.4$ to $33.5\%$. The blades live longer, and the plant sells less.

A complete explanation says that one state has many properties, that they are tied together by laws, and that a slip in one breaks a tie with another.
