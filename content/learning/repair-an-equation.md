---
{
  "title": "Repair an equation",
  "description": "Take the van der Waals equation apart, exchange one part at a time, and see what each repair buys.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Equations of state and real data",
  "objectives": [
    "Connect each part of an equation of state with a property it controls.",
    "Recognize two errors that cancel."
  ],
  "prerequisites": [
    "The van der Waals equation as room and attraction."
  ],
  "concepts": [
    "cubic-equations-of-state",
    "carnahan-starling",
    "van-der-waals-equation"
  ],
  "labs": [
    "build-an-equation",
    "equation-league"
  ],
  "checks": {
    "hand": [
      {
        "id": "crowded",
        "label": "Van der Waals pressure factor at bρ = 0.8 · Absolute tolerance 0.05",
        "target": 5.0,
        "abs_tol": 0.05,
        "rel_tol": 0,
        "feedback": "Use 1/(1 − bρ)."
      },
      {
        "id": "spheres",
        "label": "Hard-sphere pressure factor at η = 0.2 · Absolute tolerance 0.06",
        "target": 2.4,
        "abs_tol": 0.06,
        "rel_tol": 0,
        "feedback": "Insert η = 0.2 into the Carnahan–Starling expression."
      }
    ]
  }
}
---

Every simple equation of state has the same two parts:

$$
P=\underbrace{\text{(room)}}_{\text{molecules need space}}-\underbrace{\text{(attraction)}}_{\text{neighbors pull}}.
$$

Van der Waals guessed the simplest form for both. For more than a century people have repaired his guesses. In this workshop you exchange the parts yourself and test the result against data after every change.

## [guess] Which part is broken?

Van der Waals made three simplifications:

1. **Room.** Each molecule blocks a fixed volume $b$, however crowded the fluid is.
2. **Attraction in a crowd.** Twice as many molecules means twice as many neighbors, without limit.
3. **Attraction in the heat.** Hot and cold molecules feel the same average attraction.

You may repair only one. Which repair helps the *vapor pressure* most? Which helps the *volume of the liquid* most?

{{notebook:guess|My two choices, with a reason for each}}

### Solution: Compare with other guesses

It is tempting to say that the room must matter most for a liquid, since a liquid is crowded. It is also true that the first simplification is the worst of the three. Whether this makes it the best *repair* is a different question. You will see.

## [hand] How wrong is the room?

Look at molecules without any attraction. At a density with $b\rho=0.8$, the van der Waals room multiplies the ideal pressure by $1/(1-b\rho)$. For real hard spheres the Carnahan–Starling expression is almost exact:

$$
\frac{1+\eta+\eta^2-\eta^3}{(1-\eta)^3},\qquad \eta=\frac{b\rho}{4}=0.2 .
$$

Here $\eta$ is the share of space that the spheres fill. Calculate both factors.

### Solution

Van der Waals gives $1/0.2=5.0$. Hard spheres give $(1+0.2+0.04-0.008)/0.512=2.4$. In a dense fluid the old formula makes the molecules push twice as hard as they should.

The reason is that blocked regions overlap. When two spheres are close, they share a part of the space that they deny to a third one.

## [measure] Exchange one part at a time

Start with van der Waals and propane. Change one part, write down both errors, and change it back before you try the next part.

{{experiment:build-an-equation}}

{{notebook:saw|A table with the change I made, the error of the pressure, and the error of the volume}}

### Solution: What you should see

For propane, starting from errors of $75\%$ in the pressure and $58\%$ in the volume:

| Only this part repaired | Pressure | Volume |
|---|---|---|
| Room (hard spheres) | $36\%$ | $19\%$ |
| Attraction in a crowd, $a/[v(v+b)]$ | $73\%$ | $22\%$ |
| Attraction in the heat, $1/\sqrt T$ | $16\%$ | $45\%$ |
| Attraction in the heat, set by $\omega$ | $1.2\%$ | $43\%$ |

The *fading* of the attraction repairs the vapor pressure. The *density* parts repair the volume.

## [explain] Why does each part control its own property?

Explain the pattern with molecules. Why should the vapor pressure react to how the attraction changes with temperature? Why does the volume of the liquid react to the behavior in a crowd?

### Hint: Leaving and packing

A vapor pressure is about the cost of leaving, divided by $k_BT$. A volume is about how close the neighbors come.

### Solution

A molecule in the liquid leaves if it can pay for its lost neighbors. The chance contains the factor $e^{-\text{cost}/(k_BT)}$. A small error in the cost becomes a large error in the pressure, and the error grows in the cold. An attraction that is too weak in the cold makes leaving too cheap. This is why the constant attraction gives a pressure that is too high everywhere below the critical temperature.

The volume of a liquid is a balance of forces. The attraction pulls the molecules together until the crowding pushes back. If either changes too fast or too slowly with density, the balance settles in the wrong place.

## [surprise] Repair everything

Now use all the best parts together: hard spheres, saturating attraction, and fading set by $\omega$. You have replaced every bad guess with a better one. What do you expect for the volume of the liquid? Look, and compare with the old room and the same attraction.

{{notebook:surprise|What I expected and what I got}}

### Solution

The volume gets *worse*. It is $19\%$ off for propane, while the same attraction with the wrong van der Waals room is only $8\%$ off. For methane it is $23\%$ against $2\%$.

The wrong room pushes too hard. The attraction $a/[v(v+b)]$ also pulls too hard in a dense fluid. In the Soave equation the two errors nearly cancel. When you repair one of them, the other is left alone, and you see its full size.

**A better part does not always make a better machine.** The good results of many famous equations are partly a cancellation. This is not a scandal, but you should know it. A cancellation that works for one substance need not work for the next.

## [attack] How would you prove a cancellation?

A colleague says: "Soave's equation has good liquid volumes for methane, so its picture of crowding must be right." Which test would show that this conclusion is wrong? You have simulated particles in the experiment, and you know hard spheres.

### Solution

Switch the attraction off. Without attraction only the room is left, and hard spheres are known almost exactly. The van der Waals room fails badly there, as your hand calculation showed. So the equation cannot be right for the reason that your colleague gives.

A second test is to change the substance. For propane, carbon dioxide, and water the volume error of the same equation grows to $8\%$, $14\%$, and $38\%$. A correct picture of crowding would not depend on luck.

If you want to repair the attraction properly as well, you must know how many neighbors a molecule in a dense fluid really has. This is the road that leads to [perturbation theory and SAFT](../concepts/attraction-as-a-perturbation.html).

## [close] Say it with everything closed

Explain to a friend why engineers still use an equation whose picture of crowding is wrong. Then say when this could hurt them.

{{notebook:own|In my own words}}

### Solution: Compare your explanation

A complete answer contains three points. The errors of the room and of the attraction cancel to a large part. The fading was adjusted to vapor pressures, which is what most calculations need. And it can hurt whenever something is needed that was not adjusted, above all the volume of a liquid.

When does the volume of a liquid matter so much that somebody could get hurt? Next you fill a gas cylinder.

*The theory:* [hard spheres](../concepts/hard-spheres-the-skeleton-of-liquids.html) and [two repairs](../concepts/equations-of-state-for-real-fluids.html#two-repairs).
