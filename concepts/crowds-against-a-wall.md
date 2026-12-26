<!-- Crowds against a wall | Solve a crowded line exactly, find layers without attraction, and see how a free energy can look at neighborhoods. -->
**What to bring.** [Hard spheres](hard-spheres-the-skeleton-of-liquids.html) and the [functional of a density profile](fluids-in-an-external-field.html#one-quantity-that-knows-everything).

## Does a crowd avoid the wall?

People in a packed train stand along the walls. Now take particles without any wishes. They only push, and the wall only forbids. Will they keep away from the wall, spread evenly, or gather there?

**Commit to an answer before you read on.** Many people expect a depleted layer, since nothing attracts the particles to the wall.

Look at a particle near the wall. From the inside it is hit by others. From the wall side nobody hits it, because nobody can be there. The unbalanced hits press it against the wall. The crowd gathers at the wall, and no attraction is needed.

## In plain words

If you guessed that the crowd keeps away, you are in good company. Let us check with the simplest crowd, cars on a narrow street with a wall at its end.

The cars move at random and fill 80% of the street. How often does one touch the wall? If the cars were points, the density at the wall would be the same as everywhere. But they are not points. All their moving takes place in the 20% that is left. A crowd with a fifth of the room is hit five times as often, so its pressure is five times larger, and so is the crowd at the wall. **You find a car at the wall five times more often than at an average place.**

No car likes the wall. It is simply the one place where nobody can push you back from the other side.

And behind the car that touches the wall there cannot be another one for a whole car length. So there is a gap, then a second crowd, then a weaker gap. These are the layers. You will see them in every dense liquid near a wall, and they need no attraction at all.

## A line that can be solved exactly

Put rods of length one on a line between two walls, open to a reservoir. This fluid can be solved with a short argument, and exact results are precious.

A rod with its center at $x$ divides the line in two. **The two parts know nothing of each other.** So the weight of this situation is a product:

$$
\boxed{\rho(x)=\frac{z\,\Xi(x-\tfrac12)\;\Xi(L-x-\tfrac12)}{\Xi(L)}}.
$$

Here $\Xi(\ell)$ is the total weight of all arrangements on a free length $\ell$, and $z=e^{\mu/(k_BT)}/\Lambda$ measures how eagerly the reservoir supplies rods. For $N$ rods the free length is $\ell-N$, and

$$
\Xi(\ell)=1+z\,(\ell-1)+\frac{z^2(\ell-2)^2}{2!}+\frac{z^3(\ell-3)^3}{3!}+\dots
$$

The sum ends when no further rod fits.

{{experiment:a-crowd-in-a-corridor}}

The first rod likes to stand at the wall. It leaves a gap of forbidden positions, so the next rod is found about one length farther on, and so on. **Order appears next to a wall because the wall is certain.** Everyone knows where it is. The information fades with every particle that passes it on, as it did in the [rumor](how-influence-spreads.html).

## The wall feels the pressure

There is a beautiful exact result. A hard wall is pushed only by the particles that touch it, and each delivers momentum as in an ideal gas. So the density at the wall gives the pressure:

$$
\boxed{\rho_{\rm wall}=\frac{P}{k_BT}}.
$$

This **contact theorem** holds for hard particles in any dimension, at any density. Check it in the experiment: move the walls far apart and compare the two numbers.

**Worked example.** Hard spheres fill $44$ percent of the reservoir, like the atoms of [liquid argon](hard-spheres-the-skeleton-of-liquids.html#worked-example-what-holds-liquid-argon-together).

1. **Reason.** The pressure of such a crowd is about nine times that of an ideal gas. The density at the wall must be about nine times that of the bulk.
2. **Is this possible?** The density there counts sphere *centers* in a very thin sheet. Many centers can lie in one plane if the next plane is nearly empty.
3. **Compare.** The equation of Carnahan and Starling gives $8.8$. The theory below gives $8.6$ on a grid of one fortieth of a diameter.

## Why a local theory fails

Suppose we use the free energy of the uniform fluid at each point, with the density of that point. This is called the local density approximation. At the wall we would need the pressure of hard spheres at $\eta=9\times0.44$, which means that spheres overlap several times. The formula explodes.

What went wrong? A sphere does not feel the density at its center. It feels how much room there is *around* it. The free energy must look at a neighborhood.

**The exact functional for rods.** Percus found it in 1976. Two averages are enough:

- $n_1(x)$, the chance that the point $x$ is covered by a rod. It collects the centers within half a length on either side.
- $n_0(x)$, the density of rod ends at $x$, counted as half for each end.

The excess free energy is

$$
\boxed{F_{\rm ex}=-k_BT\int n_0(x)\,\ln\big[1-n_1(x)\big]\,dx}.
$$

It says: go to each place where a rod ends, and pay for the free room that is left there. For a uniform line it gives $-\rho\ln(1-\rho)$, the free energy whose pressure is $\rho k_BT/(1-\rho)$. In one dimension [van der Waals' treatment of volume](from-crowding-and-attraction-to-an-equation-of-state.html) is exact.

## From rods to spheres

In 1989 [Yaakov Rosenfeld asked](https://scilit.com/publications/13094ec90781fc19c95cab56b43010ad) which neighborhoods matter for spheres. His answer uses the geometry of a sphere: its volume, its surface, and its radius. From the density one builds averages over the volume of a sphere ($n_3$, the filled fraction at a point) and over its surface ($n_2$, and a vector $\mathbf n_{2}$ that points toward the denser side). The free energy is a function of these averages:

$$
F_{\rm ex}=k_BT\int\left[-n_0\ln(1-n_3)+\frac{n_1n_2-\mathbf n_1\!\cdot\mathbf n_2}{1-n_3}+(n_2^3-3n_2\,\mathbf n_2^2)\,\phi(n_3)\right]d\mathbf r .
$$

The first term is the formula for rods. The others appear because spheres can meet in more ways than rods. This is **fundamental measure theory**. The function $\phi$ can be chosen so that the uniform fluid obeys the Carnahan–Starling equation. That version is [called White Bear](https://arxiv.org/pdf/cond-mat/0606658), and our experiments use it.

<details class="scientific-extension">
<summary>Mathematics: the averages for a flat geometry</summary>

Let $R=\tfrac12$ and let the density depend on $z$ only. Then

$$
n_3(z)=\pi\!\int_{-R}^{R}\!(R^2-s^2)\,\rho(z+s)\,ds,\quad
n_2(z)=2\pi R\!\int_{-R}^{R}\!\rho(z+s)\,ds,\quad
n_{2}^{\rm vec}(z)=2\pi\!\int_{-R}^{R}\!s\,\rho(z+s)\,ds,
$$

with $n_1=n_2/(4\pi R)$, $n_0=n_2/(4\pi R^2)$, and the vector $\mathbf n_1$ likewise. In the version used here

$$
\phi(n_3)=\frac{n_3+(1-n_3)^2\ln(1-n_3)}{36\pi\,n_3^2(1-n_3)^2}.
$$

For a uniform fluid $n_3=\eta$ and the vectors vanish. The free energy per sphere becomes $\eta(4-3\eta)/(1-\eta)^2$, as derived from the Carnahan–Starling equation.

To solve, start with a flat profile, calculate the work of insertion at each point, update the density, and repeat until nothing changes. A slit takes some fifty rounds, or a few hundredths of a second.

</details>

## A force that swings

Bring two walls together. At a distance of three diameters, three layers fit. At two and a half the third layer is squeezed out. The pressure on the walls rises and falls with a period of about one diameter.

This has been measured. Between two smooth sheets of mica, a liquid of round molecules of about $0.8\,\mathrm{nm}$ gives a force that [oscillates with the size of the molecule](https://apps.dtic.mil/sti/pdfs/ADA229775.pdf). At separations of a few molecules, a liquid stops being a smooth substance and shows its grains.

**An attraction from nothing.** In the experiment, choose a distance where the crowd inside pushes less than the reservoir outside. The walls are drawn together, and there is no attraction in the model at all. The same effect pulls large particles together when many small ones surround them. It is called depletion. Entropy alone can glue.

## Could it be something else?

You measure an oscillating force between two surfaces. Layering explains it. Which other causes could give oscillations? Vibrations of the apparatus have a period in time and not in distance. A surface with a regular pattern gives a period that depends on the pattern. The decisive test changes one thing: take a liquid with larger molecules. If the period grows with the molecule, layering survives the test.

## Test your intuition

Answer each question in words before opening the reply.

**Why do the layers fade with distance from the wall?**

<details><summary>Compare your reasoning</summary>

Each particle has some freedom within its layer. The position of the second depends on the first, the third on the second, and the uncertainties add up.

</details>

**The wall is replaced by a soft, repulsive cushion. What happens to the first layer?**

<details><summary>Compare your reasoning</summary>

It becomes lower and wider, since its position is less certain. The later layers also become weaker.

</details>

**Rods on a line never form a crystal or a liquid. Why does the exact solution not contradict the freezing of hard spheres?**

<details><summary>Compare your reasoning</summary>

On a line a defect cannot be avoided by going around it. Any long-range order is destroyed by a few gaps, which cost little and gain entropy. In three dimensions each sphere has many neighbors that hold it in place.

</details>
