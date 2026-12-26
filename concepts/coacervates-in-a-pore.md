<!-- A coacervate in a pore | Put the liquid of charged chains into a narrow crack. Find the physics of nitrogen in charcoal again, and arrive at questions that are still open. -->
**What to bring.** [Condensation in a pore](condensation-in-a-pore.html) and [when opposite chains meet](chains-that-attract-by-charge.html). If either is new to you, the pathways at the end show the way there.

## In plain words

You have a sticky wall and a chain of 100 units. Each unit that touches the wall gains only $\tfrac12k_BT$, less than its thermal motion. Will the chain stay?

A single unit would hardly care: $e^{1/2}=1.6$. But if just 20 units of the chain touch the wall, the chain gains $10\,k_BT$, and the factor is 22,000. **A wall that a small molecule does not notice is a trap for a long one.**

Now put two such walls close together. Chains cover both, even from a very thin solution. More chains come to those that are already there, since they like each other. If the gap is narrow, the two layers meet in the middle, and the crack fills at once.

You have seen this film before, with nitrogen and charcoal. The actors are different. There it was small molecules and simple attraction, and here it is long chains and clouds of charge. The story is the same, because it has the same three parts: a crowd that likes itself, a wall that is liked, and little room.

This is what we hoped for when we began with coins. You meet a system that nobody taught you, and you can already say what it will do.

## A strange question

What happens to a coacervate in a crack that is a few nanometers wide? The question sounds specialized. It appears when a glue enters a scratch, when a drug carrier enters a porous rock or a bone, and when droplets form between membranes in a cell.

You could start by looking for a formula. Start with a comparison:

| Nitrogen in charcoal | Charged chains in a crack |
|---|---|
| Gas outside | Dilute solution outside |
| Liquid nitrogen | Coacervate |
| Pressure $P/P_0$ | Polymer concentration $c/c_0$ |
| Attraction between molecules | Clouds of charge |
| Wall attracts molecules | Wall attracts chain units |
| Room | Room, and the shapes of the chains |

**Predict.** If the analogy holds, a crack with attractive walls should fill with coacervate although the solution outside is too dilute to form any droplet. It should fill suddenly, and it should empty late.

## Build the functional

Use the recipe of the pore. Freedom, interactions, wall, reservoir. For the interactions take the [free energy of Voorn and Overbeek](chains-that-attract-by-charge.html#the-free-energy-of-voorn-and-overbeek) at each position. The new part is the freedom of a chain.

**A chain is a walk.** The next unit must be a neighbor of the last one. So a chain cannot change its density from place to place as a gas can. Jan Scheutjens and Gerard Fleer found a practical way to [count all walks in layers next to a wall](https://edepot.wur.nl/192211). Let $G(z,s)$ be the weight of all walks of $s$ units that end in layer $z$. One more step gives

$$
\boxed{G(z,s+1)=e^{-u(z)}\left[\tfrac16G(z-1,s)+\tfrac46G(z,s)+\tfrac16G(z+1,s)\right]}.
$$

A unit in layer $z$ came from above, from below, or from the same layer. The factor $e^{-u}$ contains the field that all the other units create. The equation is the [diffusion](diffusion-and-chemical-potential.html) of a random walker, with the number of units as time.

<details class="scientific-extension">
<summary>Mathematics: from walks to densities, and why no electric potential appears</summary>

Unit $s$ of a chain sits in layer $z$ if one walk arrives there from each end. With $N$ units,

$$
\phi_p(z)=\frac{\phi_{\rm bulk}}{N}\sum_{s=1}^{N}\frac{G(z,s)\,G(z,N-s+1)}{e^{-u(z)}} .
$$

The field is the derivative of the local free energy, compared with the bulk: $u(z)=\partial f/\partial\phi_p|_z-\partial f/\partial\phi_p|_{\rm bulk}+V(z)$. The salt adjusts at each layer until its chemical potential equals that of the bath. Guess $u$, count walks, calculate $\phi_p$, update $u$, and repeat.

We take two polymers that are mirror images and walls that attract both equally. Then positive and negative charges have the same profile, the solution is neutral at every point, and the average electric potential vanishes. If the walls prefer one polymer or carry a charge, you must solve the [Poisson–Boltzmann equation](charged-walls.html) at the same time.

</details>

{{experiment:a-coacervate-in-a-crack}}

## What you find

**Neutral walls stay empty.** Without attraction the chains avoid the crack. Near a wall a chain has fewer shapes. This is a loss of entropy, and nothing pays for it.

**Attractive walls first collect a layer.** A unit gains only half a $k_BT$. But a chain has a hundred of them, so chains cover the wall even from an extremely thin solution.

**Then the crack fills, and it remembers.** For a crack of $7.4\,\mathrm{nm}$ in the default case, the walls carry a layer and the middle stays watery up to $c/c_0=0.9$. Just below the droplet limit, the crack fills suddenly. When the polymer is removed again, it stays full down to about $0.45$. It is capillary condensation with hysteresis. Nothing in the argument needed the molecules to be nitrogen.

## Something that nitrogen cannot do

Here the analogy gives more than a picture. Repeat the reasoning of the Kelvin equation. Filling the crack replaces two walls in contact with solution by two walls in contact with coacervate, and gains $2\Delta\gamma$ per area. It costs the work to bring chains from a thin solution. For each *chain* this work is $k_BT\ln(c_0/c)$, so for each unit it is $1/N$ of that. With the density $\phi/b^3$ of units in the crack of width $w$, the balance is

$$
\boxed{\ln\frac{c_0}{c}\approx\frac{2\,\Delta\gamma\,b^3}{w\,\phi\,k_BT}\;N}.
$$

**The chain length stands in the exponent.** For nitrogen a pore shifts condensation by a factor of a few. For long chains the shift can be enormous.

**Test it in the full calculation.** For a crack of $7.4\,\mathrm{nm}$, salt of $0.1\,\mathrm{mol/L}$, and a wall attraction of $0.5\,k_BT$ we compare the grand potential of the two states:

| Units per chain | Filled and unfilled are equal at $c/c_0$ | $\ln(c_0/c)$ |
|---:|---:|---:|
| $100$ | $0.64$ | $0.4$ |
| $200$ | $0.34$ | $1.1$ |
| $300$ | $0.18$ | $1.7$ |

The logarithm grows steadily with the length. It is not exactly proportional to it, since $\Delta\gamma$ and the density of the droplet also depend on the length. The estimate has passed its test as an estimate.

A tight crack can therefore collect long charged chains from solutions in which no instrument would see a droplet.

## What have we left out?

Now be your own critic. The calculation contains choices that could be wrong:

1. **The cloud term is local.** It uses the density of one layer. We know from [hard spheres](crowds-against-a-wall.html#why-a-local-theory-fails) that a local theory fails when the density changes within the range of the interaction. Here the edge of the coacervate is about as sharp as the Debye length.
2. **The theory draws salt into the droplet**, and [experiments say otherwise](chains-that-attract-by-charge.html#where-the-theory-points-the-wrong-way). In a crack this error is carried along.
3. **Real walls carry charge.** An applied voltage changes how the coacervate [spreads on a surface](https://www.osti.gov/biblio/1978914).
4. **The units are cubes on a lattice.** Layering and stiffness of the chain are absent.
5. **Time.** Long chains move slowly. A crack may not reach equilibrium during an experiment, and what looks like a phase transition may be slow transport.

Each item is a possible project. Each has a first step that you can take with the tools of this book.

## What do you need to know?

You wanted to know what happens to charged chains in a crack. Look back at what you needed:

| Question | Idea | Where |
|---|---|---|
| How likely is a state? | Weights and reservoirs | [Matter crossing a boundary](matter-crossing-a-boundary.html) |
| Why are there two phases? | Common tangent | [Why a fluid splits in two](why-a-fluid-splits-in-two.html) |
| Why do chains gather so easily? | Entropy shared by $N$ units | [Liquids on a lattice](liquids-on-a-lattice.html) |
| How do charges attract on average? | The cloud | [Ions in solution](ions-in-solution.html) |
| What does a wall do? | Functional of the density | [A gas in a field](fluids-in-an-external-field.html) |
| Why does a pore fill early? | Surface against volume | [Condensation in a pore](condensation-in-a-pore.html) |

No single step was mysterious. The question at the edge of research is a chain of small steps, and most of them were made by people who studied something else.

## Take your own question

Pick a system that interests you: water in the pores of a leaf, hydrogen in a metal, proteins between membranes, an ionic liquid in an electrode. Then walk through these steps.

1. **Say what you expect, and why.** One sentence with a mechanism.
2. **Estimate.** Compare the energies with $k_BT$ and the lengths with each other.
3. **Find the simplest model that could be wrong.** Four terms: freedom, crowding, attraction, field.
4. **Look for the data that could prove you wrong.** Prefer a prediction that nobody has tested.
5. **When it fits, find a rival.** Which other cause gives the same curve? What would separate the two?
6. **When it fails, find the missing term.** The way in which a model fails is a measurement too.

## Test your intuition

Answer each question in words before opening the reply.

**The solution contains chains of many lengths. Which ones will be found in the crack?**

<details><summary>Compare your reasoning</summary>

The long ones. The gain at the wall and in the droplet grows with the length, while the loss of freedom of the whole chain hardly does. The crack sorts the chains by length, as a droplet does.

</details>

**Salt is added until the droplets outside are close to dissolving. Does the crack still show a sudden filling?**

<details><summary>Compare your reasoning</summary>

Probably not. Confinement lowers the critical point, as it does for nitrogen. The jump should vanish in the crack before the two phases merge outside. In the experiment, compare the loops at $0.02$ and $0.30\,\mathrm{mol/L}$.

</details>

**You see that a dye-labelled polymer collects in cracks at a concentration far below the droplet limit. Have you shown capillary condensation?**

<details><summary>Compare your reasoning</summary>

No. A simple adsorbed layer also collects polymer in cracks, because a crack has more wall per volume. Look for a jump, for a loop, and for a dependence on the width of the crack that a layer alone cannot give.

</details>
