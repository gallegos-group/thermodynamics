---
{
  "title": "A program you can trust",
  "description": "Have an AI write a program for real gases, and design the tests that decide whether to believe it.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Choose tests with known answers before running a program.",
    "Explain how a mistake in a program can hide in a fitted constant."
  ],
  "prerequisites": [
    "Second virial coefficient and the Lennard-Jones energy."
  ],
  "concepts": [
    "testing-an-ai",
    "second-virial-coefficient"
  ],
  "labs": [
    "crowding-against-lingering"
  ],
  "checks": {
    "tests": [
      {
        "id": "hard-sphere-value",
        "label": "B of hard spheres (cm³/mol) · Absolute tolerance 0.3",
        "target": 49.6,
        "abs_tol": 0.3,
        "rel_tol": 0,
        "feedback": "Use half of the excluded sphere per pair, times Avogadro’s number. Watch the cubic nanometers."
      },
      {
        "id": "square-well-value",
        "label": "B of the square well (cm³/mol) · Absolute tolerance 1.5",
        "target": -152.7,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "The shell between σ and 1.5σ has 2.375 times the volume of the core, and its excess chance is e − 1."
      }
    ],
    "find": [
      {
        "id": "tail-value",
        "label": "Missing part of B at 300 K (cm³/mol) · Absolute tolerance 0.15",
        "target": -5.08,
        "abs_tol": 0.15,
        "rel_tol": 0,
        "feedback": "Far away, replace the exponential by its tangent and keep only the attraction. It is negative."
      }
    ]
  }
}
---

You want the second virial coefficient of argon,

$$
B(T)=-2\pi N_A\int_0^\infty\left[e^{-u(r)/(k_BT)}-1\right]r^2\,dr ,
$$

for a Lennard-Jones energy with $\sigma=0.34\,\mathrm{nm}$ and $\varepsilon/k_B=120\,\mathrm K$. An AI can write this program in seconds. Your job is harder. You must decide whether to believe it.

If you do not use an AI, take [this program](../downloads/working-with-ai/pair_virial.py). It was written for this workbook. Even if you do, keep it for later.

## [expect] What do you expect?

Before any program: is $B$ of argon positive or negative at $100\,\mathrm K$, and at $1000\,\mathrm K$? Give the reason with molecules.

### Solution

Cold molecules linger near each other, so $B<0$ at $100\,\mathrm K$. Hot molecules fly past each other and only the crowding remains, so $B>0$ at $1000\,\mathrm K$.

## [tests] Choose the tests first

Find two pair energies whose $B$ you can calculate by hand. Take hard spheres of diameter $\sigma$. Then add a square well of depth $\varepsilon$ between $\sigma$ and $1.5\sigma$, at the temperature where $k_BT=\varepsilon$.

### Hint: Hard spheres

The bracket is $-1$ inside $\sigma$ and zero outside.

### Hint: The well

Inside the well the bracket is constant, $e-1$. Which volume does the well have, compared with the core?

### Solution

Hard spheres give $b_0=\tfrac{2\pi}{3}N_A\sigma^3=49.6\,\mathrm{cm^3/mol}$.

The shell has $1.5^3-1=2.375$ times the volume of the core. So

$$
B=b_0\left[1-2.375\,(e-1)\right]=-3.08\,b_0=-152.7\,\mathrm{cm^3/mol}.
$$

The first test checks the units, the factor $2\pi$, and the core. The second checks the attraction and its sign.

## [brief] Write the brief

Ask an AI for the program. Which numbers does the computer need that the physics does not mention?

### Solution

A brief could be:

> Write a short Python program that uses only the standard library. It calculates the second virial coefficient in cm³/mol by integrating over the distance r, for any pair energy that I give it as a function. Include three pair energies: hard spheres, a square well, and Lennard-Jones. Make every numerical setting a named constant at the top. List the settings that you chose and what happens if each one is wrong.

The physics asks for an integral from zero to infinity. The computer needs a largest distance and a step size. Nobody told it which ones, so somebody has to choose.

## [run] Run the tests

Run the tests on the program. The supplied one prints $49.6$ and $-152.7$. Do you believe it now?

### Solution

It passes both tests, to every digit shown. The units, the sign, the core, and a well are right. That is much more than most people check. But a test only speaks about what it touches. Hold that thought.

## [argon] Now real argon

Here is the supplied program next to [reference values](../concepts/pairs-and-the-virial-expansion.html#predict-argon-from-two-numbers) based on measurements.

| $T$ (K) | 150 | 200 | 300 | 400 | 600 |
|---|---|---|---|---|---|
| Program (cm³/mol) | $-74.3$ | $-40.2$ | $-10.4$ | $2.8$ | $14.6$ |
| Reference (cm³/mol) | $-86.3$ | $-48.0$ | $-15.2$ | $-0.8$ | $11.9$ |

Look at the pattern of the deviations before you ask anybody for help. Is something with crowding wrong, or something with lingering?

### Hint: Two clues

What is the sign of the deviation, and does it grow when it gets colder or hotter?

### Solution

The program is always too high, by $12$ at $150\,\mathrm K$ and by $2.7$ at $600\,\mathrm K$. Too high means too little attraction or too much core. An error in the core would change little with temperature. This one grows in the cold, roughly as $1/T$. So **attraction is missing**. The data cannot name the line in the program, but they tell you what to look for.

## [find] Find it

Which setting could lose attraction and still pass both tests? Estimate how much is missing at $300\,\mathrm K$.

### Hint: Where did the tests look?

At which distance does the attraction end in the square well? Where does it end in argon?

### Hint: The tail

Far away $u\approx-4\varepsilon(\sigma/r)^6$, and $e^{-u/(k_BT)}-1\approx-u/(k_BT)$.

### Solution

The program stops at $2.5\sigma$. Both tests have energies that end before that, at $\sigma$ and $1.5\sigma$. They could never notice. The Lennard-Jones attraction goes on. The missing part is

$$
-2\pi N_A\int_{2.5\sigma}^\infty\frac{4\varepsilon}{k_BT}\left(\frac{\sigma}{r}\right)^6r^2\,dr
=-\frac{8\pi}{3}\,\frac{\varepsilon}{k_BT}\,\frac{N_A\sigma^3}{2.5^3}=-5.1\,\mathrm{cm^3/mol}.
$$

It is a third of the answer. At $2.5\sigma$ the energy has fallen to about $1.6\%$ of the well depth, but the volume of the shells grows as $r^2$, and many weak neighbors add up. Set the range to $20\sigma$ and the program gives $-15.5\,\mathrm{cm^3/mol}$.

The number $2.5\sigma$ is not silly. Simulations of liquids often cut the energy there to save time, and [add a correction for the tail](https://research.coe.drexel.edu/cbe/abramsgroup/msim2/node33.html). A habit from one problem was carried into another.

## [tempt] A tempting way out

A classmate has the same program and does not find the mistake. Instead they adjust the two constants. With $\sigma=0.336\,\mathrm{nm}$ and $\varepsilon/k_B=132\,\mathrm K$, the wrong program reproduces all five reference values within $0.3\,\mathrm{cm^3/mol}$. The right program with the original constants misses by up to $1.8$. Whose result is better?

### Hint: What is ε for?

Where else would you like to use the well depth of argon?

### Solution

The classmate has the better fit and the worse result. The mistake now hides inside $\varepsilon$, which came out $10\%$ too deep to pay for the missing tail. If anyone uses this depth in a correct program, the answer will be wrong, and nobody will know why.

This is the dangerous case, [right for the wrong reason](../concepts/thinking-like-a-researcher.html#four-ways-to-be-wrong). A test that exposes it needs no data. Change the range from $2.5\sigma$ to $5\sigma$. The range is not a property of argon, so the answer should hardly move. If it does, the program is not finished.

## [rules] Your own rules

Write three rules for accepting a program that somebody else, or an AI, has written.

### Solution

For example:

1. Fix at least one case with a known answer before you see the program.
2. Ask what each test cannot notice, and add one that can.
3. Change every number that is not physics. The answer must stay.

## [close] Close everything

Close the AI and this page. Explain in five sentences why the program passed both tests and failed for argon. Then predict: would cutting at $2.5\sigma$ matter more or less at $1500\,\mathrm K$? And for a gas whose attraction falls as $1/r^4$ instead of $1/r^6$?

### Solution

At $1500\,\mathrm K$ the missing part is five times smaller than at $300\,\mathrm K$, about $-1.0\,\mathrm{cm^3/mol}$, because $k_BT$ is larger compared with the attraction. With $1/r^4$ it would matter much more, since distant shells then lose their strength more slowly. (For $1/r^3$ and slower the integral never settles, and the whole idea of $B$ breaks down. Ions are such a case.)

Your explanation is complete if it says what the tests looked at, where the attraction of argon continues, and why weak but numerous neighbors matter.
