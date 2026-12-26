<!-- How influence spreads | Split the order in a liquid into direct and passed-on influence, and solve for the structure of a fluid without simulating it. -->
**What to bring.** The [pair distribution](what-a-liquid-looks-like.html), [hard spheres](hard-spheres-the-skeleton-of-liquids.html), and the [functional of the previous article](fluids-in-an-external-field.html#one-quantity-that-knows-everything).

## In plain words

You tell a story to a friend. With a chance of one half, the friend tells it to somebody else, who again passes it on with a chance of one half. How many people hear it, on average, because of you?

$$
1+\tfrac12+\tfrac14+\tfrac18+\dots=2.
$$

Now let the story be better, so that each person tells it on with a chance of 0.9. The sum is $1/(1-0.9)=10$. With 0.99 it is 100. And if everybody passes it on, there is no end.

**A tiny change in what neighbors do to each other can make an enormous change in how far it reaches.** Nobody shouts louder. The chain just breaks less often.

A liquid works like this. Molecules act on their neighbors only, and yet the order around one molecule reaches several diameters away, because it is passed on. Near the critical point the chance to pass it on approaches one, and the whole fluid knows about each of its parts.

The equation of this article is the sum above. It separates what one molecule does *directly* to another from the *total* that arrives through all the others.

## A rumor in a crowd

Hard spheres act on each other only when they touch. Yet the [pair distribution](what-a-liquid-looks-like.html) of a dense fluid shows shells at two, three, and four diameters. How can a sphere arrange others that it never touches?

Think of a rumor. You tell your neighbor, who tells the next. A person ten rows away knows something about you, although you never spoke. The knowledge travels in two ways: directly, and through others.

In 1914 Leonard Ornstein and Frits Zernike used this idea to explain why a fluid turns milky near its critical point. They [introduced a function for the correlation of density at two points](https://dwc.knaw.nl/DL/publications/PU00012463.pdf), and with it a new way to think about liquids.

## Direct and total influence

Let $h(r)=g(r)-1$ be the **total** influence. It is zero where a neighbor is as likely as anywhere else. Let $c(r)$ be the **direct** influence. Then everything that is not direct must have passed through a third molecule:

$$
\boxed{h(r_{12})=c(r_{12})+\rho\int c(r_{13})\,h(r_{32})\,d\mathbf r_3}.
$$

Molecule 1 acts directly on 3, and 3 is related to 2 by the total influence. The integral collects all possible messengers. Its strength grows with the density, since a denser fluid has more messengers.

This **Ornstein–Zernike equation** contains no approximation. It *defines* $c$. The hope is that $c$ is a much simpler function than $h$: short, like the force itself.

<details class="scientific-extension">
<summary>Mathematics: a chain of messengers becomes a geometric series</summary>

Insert the equation into itself: $h=c+\rho\,c*c+\rho^2c*c*c+\dots$, where the star stands for the integral over a messenger. In a Fourier transform each star becomes a product, so

$$
\hat h(k)=\hat c+\rho\hat c^2+\rho^2\hat c^3+\dots=\frac{\hat c(k)}{1-\rho\,\hat c(k)} .
$$

It is the same series that summed the piles of the [BET equation](layers-upon-layers.html#add-up-all-piles). The structure factor, which X-ray and neutron experiments measure, is

$$
S(k)=1+\rho\hat h(k)=\frac{1}{1-\rho\,\hat c(k)} .
$$

At $k=0$ it gives the [fluctuations in number](matter-crossing-a-boundary.html) and thereby the compressibility: $S(0)=\rho k_BT\kappa_T$.

</details>

**The milky fluid.** When $\rho\,\hat c(0)$ approaches one, the series no longer dies out. Every messenger passes on nearly the full message. The influence reaches farther and farther, until it extends over the length of a light wave. The fluid scatters light. This is [critical opalescence](near-the-critical-point.html), explained with a geometric series.

## A second equation

We have one equation and two unknown functions. Something must bring in the actual forces. Here is a trick due to Jerome Percus that connects this article with the last one.

**Hold one molecule still.** It then acts on all the others like an external field, $V(r)=u(r)$. The density of the others around it is $\rho\,g(r)$. So the structure of a uniform fluid is a problem of a fluid in a field.

Now use the condition for the minimum of the functional. Take a molecule far away as reference and approximate the change of the inserted work by its first term, which is linear in the change of density. The kernel of this term is the direct influence, and the result is

$$
g(r)=\exp\left[-\frac{u(r)}{k_BT}+h(r)-c(r)\right].
$$

This is the **hypernetted-chain** closure. If the part $e^{h-c}$ is replaced by $1+h-c$, one obtains the closure of Percus and George Yevick (1958). Both are guesses about what happens when many molecules act at once. Together with the Ornstein–Zernike equation, each of them can be solved in a fraction of a second.

<details class="scientific-extension">
<summary>Mathematics: the direct influence is a second derivative</summary>

Define $c(\mathbf r,\mathbf r')=-\dfrac{1}{k_BT}\dfrac{\delta^2F_{\rm ex}}{\delta\rho(\mathbf r)\,\delta\rho(\mathbf r')}$. Expand $\delta F_{\rm ex}/\delta\rho$ around the uniform density $\rho$:

$$
\frac{1}{k_BT}\left(\frac{\delta F_{\rm ex}}{\delta\rho(\mathbf r)}-\mu_{\rm ex}\right)\approx-\int c(|\mathbf r-\mathbf r'|)\left[\rho(\mathbf r')-\rho\right]d\mathbf r' .
$$

With $\rho(\mathbf r')-\rho=\rho\,h(r')$ the right side is $-\rho\,c*h$. By the Ornstein–Zernike equation, this equals $-(h-c)$. Insert it in the condition for the minimum with $V=u$.

So $c(r)$ answers the question: if I add density at $\mathbf r'$, how does the work of insertion change at $\mathbf r$? A theory of the functional is therefore also a theory of structure.

</details>

{{experiment:how-influence-spreads-lab}}

## Two roads to one pressure

Once $g$ and $c$ are known, the pressure can be found in two exact ways:

- **Count the pushes.** For hard spheres $P/(\rho k_BT)=1+4\eta\,g(\sigma)$.
- **Measure the stiffness.** $S(0)$ gives the slope of $P(\rho)$. Add the slopes up from zero density.

An exact theory would give one number. With an approximate $c$ the two roads end at different places.

**Worked example: hard spheres at $\eta=0.45$.**

| Road | Percus–Yevick | Hypernetted chain |
|---|---:|---:|
| Pushes | $8.3$ | $11.8$ |
| Stiffness | $9.9$ | $7.5$ |

The accurate Carnahan–Starling value is $9.4$. It lies between the two roads in both cases. And here is a small surprise: take one third of the first Percus–Yevick result and two thirds of the second. The exact formulas are $\frac{1+2\eta+3\eta^2}{(1-\eta)^2}$ and $\frac{1+\eta+\eta^2}{(1-\eta)^3}$, and the mixture is

$$
\frac13\,\frac{1+2\eta+3\eta^2}{(1-\eta)^2}+\frac23\,\frac{1+\eta+\eta^2}{(1-\eta)^3}=\frac{1+\eta+\eta^2-\eta^3}{(1-\eta)^3},
$$

exactly the Carnahan–Starling equation that we [guessed from a pattern of integers](hard-spheres-the-skeleton-of-liquids.html#an-equation-from-a-pattern). Two errors of opposite sign cancel. Is this understanding, or luck? No one has derived the weights one third and two thirds from first principles.

## A test that needs no experiment

This idea is worth keeping. **A model can be checked against itself.** If two roads that must agree do not agree, the model is wrong somewhere, and the gap tells you roughly by how much. You will meet such consistency tests again: the [contact theorem](crowds-against-a-wall.html#the-wall-feels-the-pressure) at a wall and the [Gibbs–Duhem relation](mixtures-and-the-phase-rule.html) for measured mixtures.

Agreement proves less. A model can be consistent and still have the wrong forces.

## What to watch for

- **No solution.** Near condensation these equations stop having solutions. The region where they fail need not be the region where the fluid is unstable.
- **Real molecules.** For water or chains the influence depends on orientation. The same scheme works with one function for each pair of atom types.
- **Ions.** Use the weakest guess, $c=-u/(k_BT)$, for charges and you recover the cloud of [Debye and Hückel](ions-in-solution.html).

## Test your intuition

Answer each question in words before opening the reply.

**What are $h$ and $c$ in a very thin gas?**

<details><summary>Compare your reasoning</summary>

There are no messengers. Both equal $e^{-u/(k_BT)}-1$, the function in the second virial coefficient.

</details>

**The $S(0)$ of liquid argon is about $0.05$. What does this say?**

<details><summary>Compare your reasoning</summary>

The number of atoms in a region fluctuates twenty times less, in variance, than in an ideal gas. The liquid is nearly incompressible, because its atoms leave no room.

</details>

**Two very different theories predict the same measured $S(k)$. Which other measurement could separate them?**

<details><summary>Compare your reasoning</summary>

Change the state. Measure at another temperature or density, or compare the pressure. Many force laws can give nearly the same structure at one state, since structure is mostly set by packing.

</details>
