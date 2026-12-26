---
{
  "title": "The pull of dissolved things",
  "description": "Dissolve sugar, salt, and a blood protein in water, and find out what the water is counting.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Guided by experiments",
  "objectives": [
    "Find out which quantity controls the osmotic pressure.",
    "Weigh a molecule with a pressure gauge."
  ],
  "prerequisites": [
    "Mixing gives more arrangements."
  ],
  "concepts": [
    "osmotic-pressure",
    "henrys-law",
    "debye-length"
  ],
  "labs": [
    "bench-osmometer",
    "strangers-in-a-crowd",
    "ions-and-their-clouds"
  ],
  "checks": {
    "explain": [
      {
        "id": "pressure",
        "label": "Pressure per mol/L of particles, without the salt (bar) · Absolute tolerance 0.7",
        "target": 24.8,
        "abs_tol": 0.7,
        "rel_tol": 0,
        "feedback": "Remove the salt readings and fit the explanation that counts particles."
      }
    ],
    "attack": [
      {
        "id": "mass",
        "label": "Molar mass of the unknown protein (g/mol) · Absolute tolerance 2500",
        "target": 45070,
        "abs_tol": 2500,
        "rel_tol": 0,
        "feedback": "Find the mol/L from the pressure, then divide the grams per liter by it."
      }
    ]
  }
}
---

Put a slice of cucumber into salty water and it goes limp. Put a dried bean into fresh water and it swells. Water moves toward the side that has more dissolved in it. How hard does it push?

A membrane lets only water pass. On one side is pure water and on the other a solution. The water flows in until you press on the solution hard enough to stop it. This is the **osmotic pressure**.

## [guess] Equal weights

You dissolve $10\,\mathrm g$ per liter of three things: table sugar, table salt, and albumin, a protein from blood. Rank them by their pull on the water. By how much do they differ?

{{notebook:guess|My ranking, and my reason}}

### Solution: Compare with other guesses

"All the same, because the weights are the same." "The protein, because it is huge." "The salt, because it is so salty." Each of these names a different thing that the water could be counting: grams, size, or a chemical force.

## [measure] Press back

Measure sugar, glucose, and salt along the whole range, and then albumin.

{{experiment:bench-osmometer}}

{{notebook:saw|What I saw}}

### Solution: What you should see

At $10\,\mathrm{g/L}$ the salt pulls with about $8\,\mathrm{bar}$, which is the pressure under $80\,\mathrm m$ of water. Glucose pulls with $1.4$, sugar with $0.7$, and albumin with less than $0.004\,\mathrm{bar}$. The factor between salt and albumin is about two thousand.

## [explain] What is the water counting?

Try the three explanations, first on all readings. Draw the pressure against moles on logarithmic axes. Then remove the salt and look at the best value for the pressure per mole of particles. Have you seen this number before?

### Hint: A familiar product

What is $RT$ at $25\,^\circ\mathrm C$ in $\mathrm{bar\,L/mol}$?

### Solution

The water counts **separate particles**. It does not care what they are, how large they are, or what they weigh. Salt falls apart into two ions, so each unit counts twice.

The constant is $24.8\,\mathrm{bar\,L/mol}$, and that is $RT$:

$$
\Pi=cRT .
$$

This is the ideal-gas law, for something dissolved in a liquid. Jacobus van 't Hoff noticed it in the 1880s. It is no accident. The gas pushes on its walls because each molecule gains places in a larger volume. A dissolved molecule gains places in the same way when more water comes in. Counting places does not ask whether the space is empty or full of water.

## [attack] A scale for molecules, and a small deviation

An unknown protein at $10\,\mathrm{g/L}$ gives $5.5\,\mathrm{mbar}$ at $25\,^\circ\mathrm C$. What is its molar mass?

Then fit the salt alone by counting particles. The best value is about $23$ and not $24.8$. Is it bad luck? What could make ions pull less than independent particles?

### Solution

$c=0.0055/24.8=2.2\times10^{-4}\,\mathrm{mol/L}$, so $M=10/c\approx45\,000\,\mathrm{g/mol}$. Chemists weighed the first giant molecules in this way.

The deviation is real. It is several percent, and it is still there after many readings. Positive ions gather negative ones around themselves, so the ions are not quite independent. In a [cloud of opposite charge](../concepts/ions-in-solution.html) each ion is a little less free. One story, "free particles", gets us within seven percent. The rest is the beginning of another story.

## [close] Say it with everything closed

Why must a drip for a patient contain $9\,\mathrm g$ of salt per liter and not pure water? How hard must you press seawater, with about $35\,\mathrm g$ of salt per liter, to squeeze fresh water out of it?

{{notebook:own|In my own words}}

### Solution: Compare your explanation

Pure water would flow into the blood cells and burst them. With $9\,\mathrm{g/L}$ the pull is the same inside and outside.

Seawater has about $0.6\,\mathrm{mol/L}$ of salt, or $1.2\,\mathrm{mol/L}$ of particles. That gives nearly $30\,\mathrm{bar}$, and a little less with the ion clouds. Desalination plants press harder than this, because water must also flow.

So far molecules have changed their neighbors. In the next stop they change themselves.

*The theory:* [Properties that only count heads](../concepts/dilute-solutions.html#properties-that-only-count-heads)
