---
{
  "title": "The gas law without a gas",
  "description": "One atom, a box, and a question about scale give PV = kT, the heat capacity, and the heat of a bicycle pump.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Derive the pressure from the way levels move.",
    "Derive the adiabat from unchanged chances."
  ],
  "prerequisites": [
    "Heat and work as changes of chances and levels."
  ],
  "concepts": [
    "pressure-from-levels",
    "particle-in-a-box"
  ],
  "labs": [
    "from-two-levels-to-a-moving-atom"
  ],
  "checks": {
    "adiabat": [
      {
        "id": "t-final",
        "label": "Temperature after halving the volume (K) · Absolute tolerance 1",
        "target": 476.2,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "T times V to the power 2/3 stays the same."
      },
      {
        "id": "work-in",
        "label": "Work into the gas (J/mol) · Absolute tolerance 15",
        "target": 2197,
        "abs_tol": 15,
        "rel_tol": 0,
        "feedback": "No heat enters, so the work equals the change of U = 3RT/2."
      }
    ]
  }
}
---

**A textbook gives you:** $PV=nRT$, found by Boyle, Charles, and others with real gases. Then $PV^\gamma=\text{const}$, often without a reason.

You will derive both from a single atom. You do not even need to work out the sum. It is enough to know how it *scales*.

An atom in a box of side $L$ has the levels

$$
E=\frac{h^2}{8mL^2}\,(n_x^2+n_y^2+n_z^2),\qquad n=1,2,3,\dots
$$

This is all that quantum mechanics has to contribute.

## [guess] Guess first

You push a piston in and make the box smaller, slowly, with no heat. The atom stays on its rung. Does its energy change? Does it get "hotter"?

### Solution

The rungs move up, because $L$ is in the denominator. The atom rides up with its rung, and its energy rises. Whether that means hotter you will find below.

## [push] Pressure from moving levels

Every level is proportional to $1/L^2=V^{-2/3}$. The pressure is the average of $-dE/dV$. Express it through $U$ and $V$.

### Solution

$-\dfrac{dE}{dV}=\dfrac23\dfrac EV$ for *every* level. So the average is

$$
P=\frac23\,\frac UV .
$$

No temperature appeared, and no Boltzmann weight. This holds for any chances whatever.

## [sum] The sum without adding it up

In $Z$ the levels appear only as $E/k_BT$. So $Z$ depends on $T$ and $V$ only through the single combination $TV^{2/3}$. In a large box, twice the volume offers twice the states. Which power of $TV^{2/3}$ does the job? Then find $U$ and $PV$.

### Hint: Match the volume

$Z=c\,(TV^{2/3})^p$ must be proportional to $V$.

### Solution

$\tfrac23p=1$, so $p=\tfrac32$ and

$$
Z=c\,V\,T^{3/2}.
$$

Then $U=k_BT^2\,\dfrac{\partial\ln Z}{\partial T}=\tfrac32k_BT$, and from the last part

$$
PV=\tfrac23U=k_BT .
$$

For $N$ independent atoms, $PV=Nk_BT$. Nobody measured a gas. The constant $c$ never mattered. Its value, $(2\pi mk_B)^{3/2}/h^3$, is needed at the next stop. The usual way to write the result is $Z=V/\Lambda^3$, where $\Lambda$ is the thermal wavelength.

## [adiabat] The bicycle pump

Compress the gas slowly without heat. The chances of all rungs stay as they are, because nothing knocks the atoms about. What does this say about $TV^{2/3}$? Argon at $300\,\mathrm K$ is compressed to half its volume. Find the final temperature and the work in joules per mole.

### Hint: Same chances

The chances depend on the ratios $E/k_BT$. All levels grow by the same factor. When do the ratios stay the same?

### Solution

$T$ must grow by the same factor as the levels, so $TV^{2/3}$ is constant. With $PV\propto T$ this reads $PV^{5/3}=\text{const}$. The famous exponent $5/3$ is the $2$ in $1/L^2$ and the $3$ of our three dimensions.

$T=300\times2^{2/3}=476\,\mathrm K$. The work into the gas is $\tfrac32R\,\Delta T=\tfrac32(8.314)(176.2)=2197\,\mathrm{J/mol}$.

The answer to the first question is yes: after the push the chances are those of a higher temperature. All levels rose by one factor, so the pattern of chances fits a new $T$ exactly.

## [test] Change the levels

Light in a box of mirrors has levels proportional to $1/L$, not $1/L^2$. Repeat the argument. What is the pressure of light, and how does its temperature change when the box grows eight times in volume?

### Solution

$E\propto V^{-1/3}$, so $P=\tfrac13U/V$. This is the measured pressure of radiation.

At unchanged chances, $TV^{1/3}$ is constant. Eight times the volume halves the temperature. The light that fills the universe has cooled in this way, as [Light as a gas](../concepts/light-as-a-gas.html) tells.

## [close] Say it with everything closed

Explain where the $5/3$ of a pump comes from to somebody who knows the levels of a box. Then find the hidden assumption that would fail for a very cold, very small box.

### Solution

The levels rise as $V^{-2/3}$, the chances stay, so $T$ rises as $V^{-2/3}$, and one more factor $1/V$ gives the pressure.

The hidden assumption is "twice the volume, twice the states". It needs many levels within $k_BT$. An atom that sits in its lowest state pushes with $P=\tfrac23E_1/V$, however cold it is.

**What is still missing.** We multiplied one atom by $N$. That is right for the pressure and wrong for the entropy. Next, the price of adding one more.
