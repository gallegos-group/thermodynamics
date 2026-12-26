---
{
  "title": "One place to rest",
  "description": "Let a single site be empty or full. The sum has two terms and gives the law of adsorption.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Write a sum in which the number of particles changes.",
    "Derive the Langmuir isotherm and its heat."
  ],
  "prerequisites": [
    "Chemical potential as states for each particle.",
    "The vapor pressure of a crystal."
  ],
  "concepts": [
    "langmuir-isotherm",
    "grand-canonical-ensemble"
  ],
  "labs": [
    "filling-sites-together"
  ],
  "checks": {
    "half": [
      {
        "id": "p-half",
        "label": "Pressure for a half-full surface at 120 K (kPa) · Absolute tolerance 1",
        "target": 52.9,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "Use the crystal formula with 1500 K in the exponent."
      },
      {
        "id": "theta-bar",
        "label": "Fraction filled at 100 kPa and 120 K · Absolute tolerance 0.01",
        "target": 0.654,
        "abs_tol": 0.01,
        "rel_tol": 0,
        "feedback": "P divided by P plus P-half."
      }
    ]
  }
}
---

**A textbook gives you:** the Langmuir isotherm $\theta=KP/(1+KP)$. The constant $K$ is fitted to data.

You will derive the formula from a sum of two terms, and $K$ from the last stop.

## [guess] Guess first

A crystal of argon at $80\,\mathrm K$ evaporates completely if the pressure is a little too low, and grows without end if it is a little too high. What does a single site on a surface do when you change the pressure?

### Solution

Keep your guess, and look at the end whether it was "all or nothing" or "little by little".

## [list] A door for particles

A site can be empty or hold one atom, with the energy $-u$ and the same rattling as before. Now the *number* of atoms changes too. Which weight does a state get when it takes one atom from the gas?

### Hint: Ask the bath again

Taking an energy $E$ costs the bath the factor $e^{-E/k_BT}$. Taking an atom changes its number of states too. The price of one more atom is $\mu$.

### Solution

The bath loses $e^{-E/k_BT}$ for the energy and gains $e^{\mu/k_BT}$ for giving up an atom. The weight is $e^{(\mu-E)/k_BT}$. Added over the rattling, a full site gets $q_s\,e^{\mu/k_BT}$. An empty site gets $1$.

## [add] The sum

Write the sum $\Xi$ over both states and the fraction of time $\theta$ that the site is full. Use $e^{\mu/k_BT}=P\Lambda^3/k_BT$ for the gas.

### Solution

$$
\Xi=1+q_s\,e^{\mu/k_BT},\qquad \theta=\frac{q_se^{\mu/k_BT}}{1+q_se^{\mu/k_BT}}=\frac{P}{P+P_{1/2}},\qquad P_{1/2}=\frac{k_BT}{\Lambda^3q_s}.
$$

This is Langmuir's law with $K=1/P_{1/2}$. Two terms were enough.

## [half] Recognize an old friend

Look at $P_{1/2}$. Where have you seen it? Evaluate it for argon on a site that holds it with $u/k_B=1500\,\mathrm K$ at $120\,\mathrm K$, with the same $\nu=1.29\times10^{12}\,\mathrm{s^{-1}}$. How full is the site at $100\,\mathrm{kPa}$?

### Solution

It is the formula for the vapor pressure of a crystal, with $u$ in place of $u_0$.

$P_{1/2}=\dfrac{(2\pi m)^{3/2}\nu^3}{\sqrt{k_BT}}\,e^{-1500/120}=52.9\,\mathrm{kPa}$, and $\theta=100/152.9=0.65$.

## [test] Gradual or sudden

Compare: at the pressure $P_{1/2}$ the lone site is half full, at half this pressure a third, at twice this pressure two thirds. A crystal with the same energy switches from nothing to everything at the same pressure. What is different?

### Solution

The energy of an atom in a crystal comes from its *neighbors*. A place is good only if others came too. So the atoms come together or not at all. The lone site gives its energy to anybody at any time.

Between the two is a molecule with a few sites that help each other. Hemoglobin has four, and it loads oxygen in the lung more suddenly than one site could. See it in [Filling sites together](../lab/reactions.html#filling-sites-together).

## [close] Say it with everything closed

Derive Langmuir's law on an empty page. Then predict: is a warm surface emptier or fuller at the same pressure, and what happens to a sorbent when you heat it?

### Solution

Two states, weights $1$ and $P/P_{1/2}$, divide.

$P_{1/2}$ grows steeply with $T$, so a warm surface is emptier. At $150\,\mathrm K$ our site is full only $15$ percent of the time at $100\,\mathrm{kPa}$. Plants that capture carbon dioxide use this: load the sorbent cold, heat it, and the gas comes off.

**What is still missing.** The atom chose a place. In a reaction the atoms choose their partners.
