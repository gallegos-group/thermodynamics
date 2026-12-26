---
{
  "title": "A jacket that breathes",
  "description": "A design problem: choose the pores of a membrane that stops rain and lets vapor pass.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Diffusion, interfaces, and the critical point",
  "objectives": [
    "Use surface tension and contact angle to design a pore.",
    "Find the case that makes the design fail."
  ],
  "prerequisites": [
    "Contact angle and the pressure under a curved surface."
  ],
  "concepts": [
    "capillary-evaporation",
    "contact-angle"
  ],
  "labs": [
    "a-crack-that-fills-and-empties",
    "will-it-spread"
  ],
  "checks": {
    "hold": [
      {
        "id": "entry",
        "label": "Pressure that a pore of 0.20 µm holds (kPa) · Absolute tolerance 10",
        "target": 492,
        "abs_tol": 10,
        "rel_tol": 0,
        "feedback": "ΔP = 2γ|cos θ|/r with r = 0.10 µm. Check the unit of the radius."
      }
    ],
    "choose": [
      {
        "id": "diameter",
        "label": "Largest allowed pore diameter (µm) · Absolute tolerance 0.006",
        "target": 0.251,
        "abs_tol": 0.006,
        "rel_tol": 0,
        "feedback": "Solve 4γ|cos θ|/d = 392 kPa for d."
      }
    ],
    "pull": [
      {
        "id": "bonds",
        "label": "Pull of the wall (bonds) · Absolute tolerance 0.01",
        "target": 0.33,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "cos θ = 2w - 1 with cos 110° = -0.342."
      }
    ],
    "flaw": [
      {
        "id": "meters",
        "label": "Water column that the hole of 5 µm holds (m) · Absolute tolerance 0.1",
        "target": 2.0,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "Scale the result for 0.20 µm. The pressure is inversely proportional to the diameter."
      }
    ]
  }
}
---

You design the membrane of a rain jacket. Rain must stay out. Sweat must get out as vapor, or the person inside is as wet as without a jacket. The membrane is a thin film of a fluoropolymer with many tiny pores. In products of this kind [each pore is about 20,000 times smaller than a water drop](https://en.wikipedia.org/wiki/Gore-Tex).

Use $\gamma=72\,\mathrm{mN/m}$ for water and a contact angle of $110^\circ$ on the polymer, so $\cos\theta=-0.342$. Treat the pores as round tubes of radius $r$. The pressure to push water in is $\Delta P=2\gamma|\cos\theta|/r$.

## [guess] Guess

Would you make the pores as small as possible? What do you gain, and what do you lose? Write down one sentence for each.

### Solution

Small pores hold back more pressure. But the vapor must also get through, and very narrow or few pores slow it down. So the best pore is not the smallest one. It is the largest one that is still safe.

## [hold] How much rain can it hold?

A membrane has pores with a diameter of $0.20\,\mathrm{\mu m}$. Which pressure can it hold? Express it also as the height of a column of water.

### Hint: Diameter and radius

The radius is $0.10\,\mathrm{\mu m}=1.0\times10^{-7}\,\mathrm m$.

### Solution

$\Delta P=2(0.072)(0.342)/10^{-7}=4.9\times10^5\,\mathrm{Pa}=492\,\mathrm{kPa}$. Divide by $1000\times9.81$: about $50\,\mathrm m$ of water.

## [choose] Choose the pore

A person who kneels on wet ground can press water against the fabric with the pressure of a column of $20\,\mathrm m$, or $196\,\mathrm{kPa}$. This number is our design assumption. Your company demands a safety factor of two. What is the largest pore diameter you may use?

### Hint: Solve for the diameter

With $r=d/2$ the formula is $\Delta P=4\gamma|\cos\theta|/d$.

### Solution

$d=4(0.072)(0.342)/(392\times10^3)=2.5\times10^{-7}\,\mathrm m=0.25\,\mathrm{\mu m}$.

## [vapor] Why does the vapor pass?

A classmate objects: "If water cannot enter the pore, water vapor cannot enter either." What is wrong? Also explain why the vapor does not condense inside the pore on a humid day.

### Hint: Who feels surface tension?

Compare the size of one molecule, about $0.3\,\mathrm{nm}$, with the pore.

### Solution

Surface tension belongs to a crowd. A liquid must carry a curved surface into the pore, and that costs work. A single molecule has no surface. The pore is about $800$ times wider than the molecule, so it walks through.

Condensation in the pore would need a wall that likes the liquid. Here $\cos\theta$ is negative, so the pore prefers vapor, even slightly above saturation. This is [capillary evaporation](../concepts/when-a-crack-fills-and-empties.html#a-crack-that-throws-the-liquid-out) at work.

## [pull] What does the wall offer?

In the [layer model](../concepts/calculate-the-edge-of-a-liquid.html#will-a-drop-spread), counting bonds gives $\cos\theta=2w-1$. How strongly does this wall pull, in bonds? Is it correct to say that the polymer repels water?

### Solution

$w=(1-0.342)/2=0.33$. The wall pulls on water with a third of a bond. It does not repel. It only offers less than the half bond that water would need to stay without preference.

## [flaw] One bad pore

A machine makes ten billion pores of the right size. In one place the film tore a little and left a hole of $5\,\mathrm{\mu m}$. How high a column of water does this hole hold?

### Solution

The hole is $25$ times wider than $0.20\,\mathrm{\mu m}$, so it holds $492/25=20\,\mathrm{kPa}$, or $2.0\,\mathrm m$ of water. The jacket leaks there. **The largest pore decides, not the average one.** The producer must test for the weakest place: raise the pressure slowly and look for the first drop.

## [soap] The jacket goes into the wash

After washing, some detergent stays in the fabric. The surface tension of the water falls to $30\,\mathrm{mN/m}$, and the contact angle to $70^\circ$. What happens to the design? Which of the two changes is worse?

### Hint: Look at the sign

What is the cosine of $70^\circ$?

### Solution

A lower $\gamma$ alone would reduce the pressure by a factor of $2.4$. The jacket would become weaker but would still hold about $20\,\mathrm m$ with $0.2\,\mathrm{\mu m}$ pores. The angle is much worse. At $70^\circ$ the cosine is positive. The pore now *pulls water in*, and no pore size helps. Instructions to rinse well have a reason. Oils from skin can do the same, so a designer must keep them away from the pores.

## [close] Write the recommendation

Write five sentences to your manager: the pore size, the assumption that you trust least, the test that you would do before production, and one thing that a customer must not do.

### Solution

A good answer names a diameter of at most $0.25\,\mathrm{\mu m}$ and gives the reason. The weakest assumption may be the contact angle, because it changes with detergent and oil, or the pressure under a knee, which we assumed. The test looks for the largest hole and not the average one. The customer must not leave detergent in the fabric.

The answer also says what the formula leaves out. Real pores are not round tubes, but a web of fibers. A measurement of the pressure at which the first drop appears replaces both the shape and the angle.
