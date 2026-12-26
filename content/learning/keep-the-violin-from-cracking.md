---
{
  "title": "Keep the violin from cracking",
  "description": "A design problem: choose the pores of a powder that holds the humidity of a museum case.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Choose a pore size for capillary condensation at a given humidity.",
    "Use hysteresis in a design and size the amount of material."
  ],
  "prerequisites": [
    "The Kelvin equation and the loop of a crack that fills and empties."
  ],
  "concepts": [
    "confined-phase-change",
    "kelvin-equation"
  ],
  "labs": [
    "a-crack-that-fills-and-empties"
  ],
  "checks": {
    "loss": [
      {
        "id": "grams",
        "label": "Water lost in 60 days (g) · Absolute tolerance 6",
        "target": 311,
        "abs_tol": 6,
        "rel_tol": 0,
        "feedback": "Each day one cubic meter of air is replaced. The difference is 30% of 17.3 g."
      }
    ],
    "pore": [
      {
        "id": "diameter",
        "label": "Pore diameter (nm) · Absolute tolerance 0.06",
        "target": 3.3,
        "abs_tol": 0.06,
        "rel_tol": 0,
        "feedback": "Free radius = 2 × 0.539/ln(1/0.45). Add 0.3 nm for the bound layer, then double."
      }
    ],
    "fill": [
      {
        "id": "humidity",
        "label": "Humidity at which the pore fills again (%) · Absolute tolerance 1",
        "target": 67,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Take the square root of 0.45."
      }
    ],
    "amount": [
      {
        "id": "ideal",
        "label": "Mass of the ideal powder (kg) · Absolute tolerance 0.02",
        "target": 0.62,
        "abs_tol": 0.02,
        "rel_tol": 0,
        "feedback": "Each gram gives 0.5 g of water."
      },
      {
        "id": "real",
        "label": "Mass of ordinary silica gel (kg) · Absolute tolerance 0.4",
        "target": 16.1,
        "abs_tol": 0.4,
        "rel_tol": 0,
        "feedback": "Each kilogram gives 1.93 g for each percent, and we allow 10 percent."
      }
    ]
  }
}
---

An old violin lies in a glass case. In winter the heated air of the room has a relative humidity of only $20\%$. Wood that dries too much shrinks and can crack. The museum wants $50\%$ in the case and allows it to fall to $40\%$. There is no room for a machine. You may put a drawer with a porous powder under the violin.

The case holds $1\,\mathrm{m^3}$ of air at $20\,^\circ\mathrm C$. It leaks: [about one exchange of air per day is typical for a display case](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/silica-gel-relative-humidity.html). Saturated air at $20\,^\circ\mathrm C$ holds $17.3\,\mathrm g$ of water per cubic meter.

## [guess] Guess

Would a glass of water in the case do the job? What would the humidity become? What must the powder do that the glass cannot?

### Solution

Over open water the humidity drifts toward $100\%$, as far as the leak allows. That would be bad for the violin, and mold would grow. The powder must hold water *less* willingly than a glass, so that it gives off vapor only when the air falls below about one half of saturation. A narrow pore does just this.

## [loss] How much water leaks away?

The case is at $50\%$ and the room at $20\%$. How much water is lost in a dry season of $60$ days?

### Hint: One day

Each day one cubic meter of air at $50\%$ leaves and one at $20\%$ enters.

### Solution

$0.30\times17.3=5.2\,\mathrm g$ per day, and $311\,\mathrm g$ in $60$ days. That is a large glass of water.

## [pore] Choose the pore

You want pores that release their water at $45\%$. When a full round pore empties from its open end, the surface of the water is hollow like the inside of a ball. The Kelvin equation then reads

$$
\ln\frac{P}{P_0}=-\frac{2}{r}\,\frac{\gamma v}{k_BT},\qquad\frac{\gamma v}{k_BT}=0.539\,\mathrm{nm}
$$

for water at $20\,^\circ\mathrm C$. Here $r$ is the free radius. About one layer of water, $0.3\,\mathrm{nm}$, stays bound to the wall. Which pore diameter do you order?

### Hint: Free radius first

$\ln(1/0.45)=0.799$.

### Hint: Then the wall

The real radius is the free radius plus the bound layer.

### Solution

$r=2(0.539)/0.799=1.35\,\mathrm{nm}$. With the bound layer the radius is $1.65\,\mathrm{nm}$, and the diameter is $3.3\,\mathrm{nm}$.

## [fill] The way back

In spring the air becomes humid again. Before the pore is full, water covers its wall like the lining of a sleeve. This surface is curved in only one direction, so it has half the effect:

$$
\ln\frac{P}{P_0}=-\frac{1}{r}\,\frac{\gamma v}{k_BT}.
$$

At which humidity does the pore fill? Find the simple relation between the two humidities.

### Hint: Half of a logarithm

What does it mean for a number when its logarithm is halved?

### Solution

The filling humidity is the square root of the emptying one: $\sqrt{0.45}=0.67$. The pore empties at $45\%$ and fills at $67\%$. This is a loop like the one in the [experiment](../lab/edges-and-pores.html#a-crack-that-fills-and-empties).

## [conflict] A wish that cannot be fulfilled

The museum now asks for more: one powder with one pore size that keeps the case between $40\%$ and $60\%$, in dry winters and in humid summers. Show that this rule for the loop forbids it. What can you offer?

### Hint: Start at 60%

If the pore must fill at $60\%$ or below, where does it empty?

### Solution

Filling at $60\%$ means emptying at $0.60^2=36\%$, below the limit of $40\%$. Emptying at $40\%$ means filling at $63\%$, above the limit. No single size satisfies both.

Offers that work: use the powder for the winter only, and refill it with moist air outside the case. Or use two powders, one for each season. Or take pores so narrow that the loop is small. The [warm or narrow crack](../concepts/when-a-crack-fills-and-empties.html#warm-the-crack) shows that this is possible in principle, but narrower pores also act at a lower humidity. This has to be measured.

## [amount] How much powder?

An ideal powder has $0.50\,\mathrm{cm^3}$ of equal pores in each gram, and all of them empty at $45\%$. How many kilograms replace the $311\,\mathrm g$?

Then compare with ordinary silica gel. Near $50\%$ it exchanges about [$1.93\,\mathrm g$ of water per kilogram for each percent of humidity](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/technical-bulletins/silica-gel-relative-humidity.html). The humidity may fall by $10$ percent.

### Solution

Ideal: $311/0.50=622\,\mathrm g=0.62\,\mathrm{kg}$.

Ordinary gel: each kilogram gives $19.3\,\mathrm g$, so $311/19.3=16\,\mathrm{kg}$ are needed.

The factor of $26$ is the price of having many different pore sizes. Most pores of the ordinary gel empty at another humidity and do not help. The method in the museum guide uses the same kind of estimate and also asks for kilograms per cubic meter.

## [cheaper] Is there a cheaper way?

Ideal powders are expensive. You may also spend money on a tighter case, with $0.3$ exchanges of air per day. How much ordinary gel do you need then? Which solution do you recommend?

### Solution

The loss falls to $93\,\mathrm g$ and the gel to $4.8\,\mathrm{kg}$. Sealing the case is simple and also keeps dust out. Many designers start there. **The best sorbent is sometimes a better seal.** But a tight case also keeps vapors from wood and glue inside, so the materials must be chosen with care.

## [rival] Right for the wrong reason?

After one winter the humidity never fell below $47\%$. The museum is happy with your powder. Give another explanation for the good result, and a test.

### Solution

Perhaps the winter was mild and the room was more humid than usual. Or the wood of the case and of the violin supplied the water. That would be a failure, since the violin should not be the buffer. Weigh the drawer before and after the winter. If your calculation is right, it has lost about the amount of water that leaked away. A sensor in the room gives the second number.

## [close] Close everything

In five sentences, explain to the director why a powder can hold the humidity at one value, why the size of the pores matters, and why it acts differently on the way up and on the way down. Then predict: the case is moved to a warmer room. Does the pore empty at a lower or a higher humidity?

### Hint: Look at the group

Which way does $\gamma v/k_BT$ change on heating?

### Solution

Water in a narrow pore that it wets is more comfortable than in a glass, so it evaporates only into drier air. The size of the pore sets how dry. On the way up, a full pore must first form from a thin lining, which needs more humidity.

On heating, $\gamma$ falls and $k_BT$ rises, so $\gamma v/k_BT$ becomes smaller. The exponent is closer to zero, and the pore empties at a *higher* relative humidity. The change is small for a few degrees.
