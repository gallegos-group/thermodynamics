<!-- Mixtures and the phase rule | Give every species its own share of a property, mix without interactions, and count how many variables you may choose. -->
**Play first.** Two kinds of molecules share a glass. You make life more comfortable for one kind. Can life stay the same for the other? [Slide the composition](../lab/mixtures.html#reading-tangent-intercepts) and watch the two ends of the tangent line.

## In plain words

A class of 20 students has an average grade of 70. A new student comes, and the average rises to 71. What is the grade of the new student? Not 71. The total went from 1400 to 1491, so the grade is 91. **To find out what somebody contributes, look at how the total changes when they arrive.**

Molecules in a mixture must be asked in the same way. One mole of water has a volume of $18\ \mathrm{cm^3}$. Pour it into a large barrel of water, and the barrel gains 18. Pour it into a large barrel of ethanol, and the barrel gains [only about 14](https://en.wikipedia.org/wiki/Partial_molar_property). The water has not shrunk. Its molecules have found places between the ethanol molecules that nobody was using.

So a mole of water does not have *a* volume. It has a volume *in this company*. The same is true of its energy, its entropy, and its wish to leave. For each of them we ask the question of the new student.

The most important answer is the last one. The amount by which the Gibbs energy of a mixture grows when one more mole of water arrives is the chemical potential of water.

## One plus one is not always two

Mix $50\,\mathrm{cm^3}$ of ethanol with $50\,\mathrm{cm^3}$ of water. You get about $96\,\mathrm{cm^3}$. Nothing evaporated. What happened to the rest?

Volume is a property of neighborhoods and not of molecules. A water molecule among ethanol molecules needs a different amount of space than among its own kind. We therefore need to ask a more careful question: **how much does the volume of this mixture change when I add a little more water?**

## Partial molar properties

For any extensive property $M$ of a mixture define

$$
\overline M_i=\left(\frac{\partial M}{\partial n_i}\right)_{T,P,n_{j\ne i}} .
$$

This is the contribution of one mole of species $i$ in the present company. Build a mixture by adding all species in fixed proportion. Their company never changes, so the contributions add up:

$$
M=\sum_in_i\overline M_i .
$$

The most important case is the Gibbs energy, because $\overline G_i=\mu_i$. The chemical potential is the partial molar Gibbs energy.

**Try it with marbles and sand.** Fill a bucket with marbles and pour in one cup of sand. The level hardly rises, because the sand slips into the gaps. In this company the sand has a partial volume near zero. Pour the same cup into a bucket of sand, and the level rises by a full cup. The grains did not change. Their neighbors did.

**Partners are not independent.** Suppose a change makes life better for the water. Then it must have changed life for the ethanol too. Differentiate the sum and compare it with the definition. At constant $T$ and $P$ this gives

$$
\boxed{\sum_ix_i\,d\mu_i=0}.
$$

Try numbers. One molecule in four is ethanol. A small change raises the chemical potential of ethanol by $3$ units. Then $0.25\times3+0.75\times d\mu_{\rm water}=0$, and that of water must fall by $1$. The two always move in opposite directions, and the rarer species moves farther.

This is the **Gibbs–Duhem equation**. In a mixture of two species you need to measure only one of them. It is also a test for data. If two measured curves break this rule, at least one of them is wrong.

## Mixing without interactions

Start with the simplest mixture. The molecules are of similar size and attract each other equally. Then mixing changes no energy. Only the arrangements matter. We [counted them](gas-of-particles.html#why-the-factor-matters) when we removed a wall between two gases:

$$
\Delta S_{\rm mix}=-R\sum_ix_i\ln x_i,\qquad \Delta G_{\rm mix}=RT\sum_ix_i\ln x_i .
$$

Take the derivative with respect to the amount of one species:

$$
\boxed{\mu_i=\mu_i^*(T,P)+RT\ln x_i}.
$$

A molecule in a mixture has a lower chemical potential than in the pure liquid. It is not held more strongly. It simply has more ways to be placed. **This is why mixing happens by itself and separation costs work.**

Look at the slope near $x_i=0$. The logarithm falls without limit. The last traces of an impurity are extremely comfortable where they are, so perfectly pure substances do not exist, and very pure ones are expensive.

## Real mixtures

When unlike molecules attract each other differently, add a correction factor to the mole fraction:

$$
\mu_i=\mu_i^*+RT\ln(\gamma_ix_i).
$$

The **activity coefficient** $\gamma_i$ measures how uncomfortable a molecule is compared with the ideal mixture. If $\gamma_i>1$ it would rather leave, and it does so more easily. If $\gamma_i<1$ it is held back. The corresponding extra free energy is the **excess Gibbs energy**

$$
G^E=RT\sum_ix_i\ln\gamma_i .
$$

The next two articles build models for it from molecules.

{{experiment:reading-tangent-intercepts}}

The experiment shows a useful picture. Plot the Gibbs energy of mixing against $x_1$ and draw the tangent at your composition. The tangent meets the two axes at the chemical potentials of the two species. Move along the curve and watch both intercepts. When one goes up the other goes down, as Gibbs and Duhem demand. If a single line touches the curve at two points, two liquids of different composition have equal chemical potentials. They can sit side by side, like oil and water.

## How many knobs do you have?

You fill a vessel with a mixture and let it reach equilibrium. How many properties can you still choose freely?

Count the unknowns. Each of $\pi$ phases has $C-1$ independent mole fractions, and all phases share $T$ and $P$. That makes $\pi(C-1)+2$ variables. Now count the conditions. Each of the $C$ species must have the same chemical potential in all phases, which gives $C(\pi-1)$ equations. The difference is the number of free choices:

$$
\boxed{F=C-\pi+2}.
$$

This is the **Gibbs phase rule**. It uses no property of any substance.

| System | $C$ | $\pi$ | $F$ | What it means |
|---|---:|---:|---:|---|
| Water vapor | $1$ | $1$ | $2$ | Choose $T$ and $P$ |
| Boiling water | $1$ | $2$ | $1$ | Choose $P$ and $T$ follows |
| Ice, water, and vapor | $1$ | $3$ | $0$ | One point in nature |
| Boiling ethanol and water | $2$ | $2$ | $2$ | Choose $P$ and one composition |

The third row is why the triple point of water served as the standard for the kelvin until 2019. Nature provides it without any adjustment.

## Worked example: the least work to purify air

What is the least work needed to separate one mole of air into nitrogen and oxygen at $298\,\mathrm K$ and $1\,\mathrm{bar}$?

1. **Reason.** The pure gases have lost the entropy of mixing. The least work replaces it.
2. **Calculate.** With $21$ percent oxygen, $-\sum x_i\ln x_i=0.514$. The least work is $0.514\times8.314\times298=1.27\,\mathrm{kJ/mol}$ of air.
3. **Per product.** One mole of air contains $0.21$ mole of oxygen, so the work is $6.1\,\mathrm{kJ}$ per mole of oxygen.
4. **Judge.** Large plants need several times this amount. The rest is lost to friction, temperature differences, and mixing inside the equipment. The limit does not depend on the method, so it tells us how much room for improvement is left.

## What we have built

Each species in a mixture carries its own chemical potential. The mixing entropy lowers all of them. What remains is energy: who prefers whom as a neighbor?

## Right for the wrong reason?

**You see:** ethanol and water mixed have less volume than before.

**A rival:** small water molecules slip into the holes between large ethanol molecules.

This picture is popular, and it may be part of the truth. But steel balls and sand also do this, and nobody would call it chemistry. Look at the heat. Mixing also releases heat, which filled holes do not explain. Look at the partial volume of a little ethanol in much water, which is smaller than its volume in pure ethanol. New bonds and a new arrangement of the water are needed too.

## Test your intuition

Answer each question in words before opening the reply.

**You measure that adding salt lowers the chemical potential of water. What does the Gibbs–Duhem equation say about the salt?**

<details><summary>Compare your reasoning</summary>

As the salt concentration rises, the chemical potential of the salt must rise while that of the water falls. The two changes are tied together by the composition.

</details>

**Can four phases of pure water be in equilibrium?**

<details><summary>Compare your reasoning</summary>

No. The phase rule gives $F=1-4+2=-1$. Four phases would need more conditions than there are variables.

</details>

**A supplier offers a solvent of $99.9999$ percent purity at a hundred times the price of $99$ percent. Does the least work of separation explain the price?**

<details><summary>Compare your reasoning</summary>

No. The least work grows only slowly with purity. The price comes from handling many moles of material for every mole of impurity removed, and from equipment that can keep such a product clean.

</details>
