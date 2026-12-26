---
{
  "title": "Why salt melts ice",
  "description": "Count the ways to place strangers in a liquid. One count explains salted roads, osmosis, and oil on water.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive the lowering of μ by dissolved particles from a count.",
    "Predict freezing points and the limit of mixing."
  ],
  "prerequisites": [
    "Chemical potential.",
    "ln N! ≈ N ln N − N."
  ],
  "concepts": [
    "osmotic-pressure",
    "ideal-mixing",
    "regular-solution"
  ],
  "labs": [
    "strangers-in-a-crowd",
    "mixing-on-a-lattice"
  ],
  "checks": {
    "freeze": [
      {
        "id": "kf",
        "label": "Fall of the freezing point for 1 mol of particles in 1 kg of water (K) · Absolute tolerance 0.04",
        "target": 1.86,
        "abs_tol": 0.04,
        "rel_tol": 0,
        "feedback": "ΔT = R T² x / Δh with x = 0.0180."
      },
      {
        "id": "sea",
        "label": "Fall for seawater with 1.1 mol/kg (K) · Absolute tolerance 0.08",
        "target": 2.05,
        "abs_tol": 0.08,
        "rel_tol": 0,
        "feedback": "Multiply by 1.1."
      }
    ],
    "oil": [
      {
        "id": "chi",
        "label": "Smallest χ for which a half-and-half mixture splits · Absolute tolerance 0.001",
        "target": 2,
        "abs_tol": 0.001,
        "rel_tol": 0,
        "feedback": "Set the second derivative at x = 1/2 to zero."
      }
    ]
  }
}
---

**A textbook gives you:** a list of "colligative properties", each with its own constant for each solvent.

There is one property, and it is a count.

## [guess] Guess first

You dissolve sugar in one glass of water and salt in another, the same number of moles. Does the freezing point care that sugar is large and sweet and that salt is made of charges?

### Solution

It cares about one thing only, and you will find out which. Write down your guess for the ratio of the two effects.

## [list] Places for strangers

Put $N_1$ molecules of water and $N_2$ strangers on $N=N_1+N_2$ places. Every arrangement has the same energy. How many arrangements are there? Write $\ln\Omega$ with the fractions $x_1$ and $x_2$.

### Solution

$$
\Omega=\frac{N!}{N_1!\,N_2!},\qquad \ln\Omega=-N_1\ln x_1-N_2\ln x_2 .
$$

## [ask] What does the water notice?

The free energy gets the extra term $-k_BT\ln\Omega$. Take the derivative with respect to $N_1$. By how much does $\mu$ of the water change?

### Hint: A pleasant cancellation

Besides $\ln x_1$ all other terms add up to zero.

### Solution

$$
\Delta\mu_1=RT\ln x_1\approx-RT\,x_2 .
$$

The strangers give every molecule of water more ways to be placed. The water is more comfortable in the mixture than alone. Its vapor pressure falls to $x_1$ times the old one, which is Raoult's law. Nothing in the formula knows who the strangers are.

## [freeze] Ice stays out

Ice is made of water alone, so its $\mu$ does not change. At the old freezing point the liquid is now the better place, and the ice melts. How far must you cool to restore the balance?

At the freezing point $\mu$ of ice and water are equal. When you cool by $\Delta T$, ice gains the advantage $\dfrac{\Delta h}{T}\Delta T$ with $\Delta h=6010\,\mathrm{J/mol}$. Find $\Delta T$ for one mole of particles in $1\,\mathrm{kg}$ of water, and for seawater with $1.1\,\mathrm{mol}$ of ions.

### Hint: The fraction

$1\,\mathrm{kg}$ of water is $55.5\,\mathrm{mol}$, so $x_2\approx1/55.5=0.0180$.

### Solution

$\Delta T=\dfrac{RT^2x_2}{\Delta h}=\dfrac{8.314\times273.15^2\times0.0180}{6010}=1.86\,\mathrm K$. For the sea $2.05\,\mathrm K$.

## [test] Test it with sugar, salt, and the sea

Measured: $1.86\,\mathrm K$ for a mole of sugar in a kilogram of water, in the limit of small amounts. Almost twice as much for table salt. The sea freezes at about $-1.9\,^\circ\mathrm C$. Explain all three.

### Solution

Sugar gives one particle for each formula, and table salt gives two, Na⁺ and Cl⁻. That is the ratio from the first question.

The sea is $0.15\,\mathrm K$ short. The arrangements of ions do not all have the same energy, because each ion gathers the opposite kind around it. So they act as if they were a little fewer. Counting alone is right in the limit and good to some percent in the sea.

## [oil] Strangers that nobody likes

Now let unlike neighbors cost energy. For the fraction $x$ of the second kind the free energy of mixing becomes

$$
\frac{\Delta g}{RT}=x\ln x+(1-x)\ln(1-x)+\chi\,x(1-x),
$$

where $\chi$ is the cost divided by $k_BT$. For which $\chi$ does the curve get a hump in the middle? What happens then?

### Solution

The second derivative is $\dfrac1x+\dfrac{1}{1-x}-2\chi$. At $x=\tfrac12$ it is $4-2\chi$, and it turns negative for $\chi>2$.

A hump means that the liquid divides. It is the ruler of the last stop once more, with composition in place of volume. Oil and water, steam and water, and vapor and crystal all follow one picture.

## [close] Say it with everything closed

Explain to a driver why salt melts ice. No word may be longer than "arrangement". Then predict: the same sugar water is separated from pure water by a skin that only water can pass. Which way does the water go, and what would stop it?

### Solution

Salt gives the liquid water more ways to be arranged, and ice has no share in that. So water leaves the ice.

Water goes into the sugar solution, where its $\mu$ is lower. A pressure on the solution raises $\mu$ again. The flow stops when $\Pi v=RTx_2$, which gives $\Pi=RT\,c$, the formula of a gas. To push it back is to make [fresh water from the sea](fresh-water-from-the-sea.html).

**What is still missing.** We always asked for the average. Next, we look at what it hides.
