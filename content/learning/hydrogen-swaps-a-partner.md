---
{
  "title": "Hydrogen swaps a partner",
  "description": "Calculate an equilibrium constant from masses and light, without touching a chemical.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive an equilibrium constant as a ratio of sums.",
    "Separate counting, motion, and energy in ln K."
  ],
  "prerequisites": [
    "Sums for translation, rotation, and vibration.",
    "Chemical potential."
  ],
  "concepts": [
    "equilibrium-constant"
  ],
  "labs": [
    "balance-of-a-reaction"
  ],
  "checks": {
    "count": [
      {
        "id": "k-count",
        "label": "K from counting alone · Absolute tolerance 0",
        "target": 4,
        "abs_tol": 0,
        "rel_tol": 0,
        "feedback": "Half of all random pairs are mixed, a quarter are HH, a quarter are DD."
      }
    ],
    "energy": [
      {
        "id": "zero-factor",
        "label": "Energy factor at 298.15 K · Absolute tolerance 0.004",
        "target": 0.768,
        "abs_tol": 0.004,
        "rel_tol": 0,
        "feedback": "Convert 54.8 1/cm to 78.8 K."
      },
      {
        "id": "k-full",
        "label": "K at 298.15 K · Absolute tolerance 0.03",
        "target": 3.26,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Multiply 4, 1.193, 0.890 and the energy factor."
      }
    ]
  }
}
---

**A textbook gives you:** $\ln K=-\Delta G^\circ/RT$ and a long table of $\Delta G^\circ$. The table was made from measurements, and the reason for the numbers stays in the dark.

Take the simplest reaction there is. Hydrogen comes with a heavy twin, deuterium, whose nucleus weighs twice as much:

$$
\mathrm{H_2+D_2\rightleftharpoons2\,HD},\qquad K=\frac{P_{\rm HD}^2}{P_{\rm H_2}P_{\rm D_2}} .
$$

The electrons do not care about the mass of a nucleus. All bonds are equally strong. What decides?

## [guess] Guess first

If the bonds are the same, will the mixture end as all HD, as no HD, or in between?

### Solution

Think of socks in a drawer. If you pull out pairs in the dark, you get mixed pairs more often than you like.

## [count] Count the socks

Equal numbers of H and D atoms pair up at random. Find the fractions of H₂, D₂, and HD, and $K$.

### Solution

$\tfrac14$, $\tfrac14$, and $\tfrac12$. So $K=\dfrac{(1/2)^2}{(1/4)(1/4)}=4$.

No energy has entered. A mixed pair is more common because it can be formed in two ways.

## [ask] From sums to K

Three gases share a vessel. In balance two HD are worth as much as one H₂ and one D₂: $2\mu_{\rm HD}=\mu_{\rm H_2}+\mu_{\rm D_2}$. With $\mu=-k_BT\ln(q/N)$, show that $K$ is a ratio of sums. Which factors survive?

### Hint: The volumes

There are two molecules on each side, so all volumes cancel.

### Solution

$$
K=\frac{q_{\rm HD}^2}{q_{\rm H_2}\,q_{\rm D_2}} .
$$

Each $q$ is a product: translation goes as $m^{3/2}$, rotation as $T/(\sigma\theta_r)$, and the lowest level gives $e^{-E_0/k_BT}$. Here $\sigma=2$ for H₂ and D₂, because half a turn brings back the same state, and $\sigma=1$ for HD. The two factors $2$ give the $4$ of the socks.

**This holds for every reaction.** An equilibrium constant is the number of states that the products offer divided by the number that the reactants offer. If the number of molecules changes, a pressure stays in the formula, and squeezing the gas shifts the balance.

## [energy] Put in the numbers

The masses give $1.193$ and the rotations $0.890$. A vibration is never quite at rest, not even in its lowest state. These lowest energies are $2179.3$, $1546.5$, and $1890.3\,\mathrm{cm^{-1}}$ for H₂, D₂, and HD. Find the energy factor at $298.15\,\mathrm K$ and then $K$. Use $hc/k_B=1.4388\,\mathrm{cm\,K}$.

### Solution

Two HD have $2(1890.3)-2179.3-1546.5=54.8\,\mathrm{cm^{-1}}$ more than the pair on the left. This is $78.8\,\mathrm K$, and the factor is $e^{-78.8/298.15}=0.768$.

$K=4\times1.193\times0.890\times0.768=3.26$.

## [test] Test it

The [National Bureau of Standards](https://nvlpubs.nist.gov/nistpubs/jres/041/5/V41.N05.A03.pdf) calculated $K$ from spectra in this way and plotted measured points along the curve. The authors trusted the curve more than the points. Is that reasonable? And what does your formula predict for $100\,\mathrm K$ and for great heat?

### Solution

Masses, distances, and vibrations are known from light to many digits. A chemical analysis of three nearly identical gases is hard. So yes. Still, only the points could have shown that the *idea* is right.

At $100\,\mathrm K$ the energy factor is $0.455$ and $K=1.93$. In the cold, energy decides, and HD is slightly worse off. In great heat the energy factor goes to one, and counting decides. When the vibrations open too, the small mass factors cancel, and $K$ goes to the $4$ of the socks.

## [close] Say it with everything closed

Say why reactions do not simply run to the side with the lowest energy. Then predict the sign: heat is taken up when two HD form. Does $K$ rise or fall with temperature, and does this agree with your numbers?

### Solution

The side with more states has a chance even when its energy is higher. Cold favors low energy, heat favors many states.

$K$ must rise: $1.93$ at $100\,\mathrm K$, $3.26$ at $298\,\mathrm K$. This rule carries the name of van 't Hoff. It is the slope of a logarithm of sums, like every heat before it.

**What is still missing.** So far no molecule has felt another one, except as a neighbor in a crystal. Real gases do, and there the sum becomes hard.
