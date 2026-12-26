<!-- Liquids on a lattice | Seat molecules on a grid, count neighbors, and explain oil and water, polymers, and why like dissolves like. -->
**Play first.** Two liquids barely dislike each other, and they still mix. Now join the molecules of one liquid into long chains, without changing the dislike. Will they still mix? Decide, then [make the chains longer](../lab/mixtures.html#mixing-on-a-lattice).

## In plain words

Invite people of two families to a long table. If the families get on well, you can seat them in any order. If they dislike each other a little, will they sit apart?

It depends on what they gain by mixing. Mixing offers many more seating orders, and that is entropy. **Each guest who may sit anywhere brings a share of it.** For single guests this share is large, and they forgive a dislike up to $\chi=2$. You will meet this number $\chi$ below. It is the cost of having the other family as neighbors, in units of $k_BT$.

Now let the guests of one family sit in groups of 100 who insist on holding hands. They take the same number of chairs and have the same neighbors. But a group makes one choice and not a hundred. Its share of the entropy is a hundred times smaller. Now the two families separate as soon as $\chi$ exceeds $0.6$.

This is why two plastics almost never mix, although their molecules hardly dislike each other. They are not hostile. They have just nothing to gain.

## Who prefers whom?

Oil and water separate. Ethanol and water mix completely. Two different plastics almost never mix. The mixing entropy favors mixing in every case, so energy must decide.

Use the simplest model that has both: a grid of seats. Each seat holds one molecule. Each molecule touches $z$ neighbors. Nothing is empty, so the crowding is the same everywhere and drops out of the problem. The only questions are who sits where and who sits next to whom.

## The energy of company

There are three kinds of contacts with energies $\varepsilon_{11}$, $\varepsilon_{22}$, and $\varepsilon_{12}$. When you mix, some 1–1 and 2–2 contacts break and 1–2 contacts form. Swap a molecule of each kind into the other liquid. The cost of making one unlike contact is

$$
\Delta\varepsilon=\varepsilon_{12}-\tfrac12(\varepsilon_{11}+\varepsilon_{22}).
$$

Notice that the strength of attraction does not matter by itself. What matters is whether unlike neighbors are worse than the average of like ones. For ordinary attractions between round molecules $\varepsilon_{12}$ is close to the geometric mean $-\sqrt{\varepsilon_{11}\varepsilon_{22}}$. The geometric mean is never larger than the arithmetic mean, so unlike contacts are usually a little worse. The cost is smallest when the two substances attract equally. **Like dissolves like, because equals lose nothing by mixing.**

### Four seats by hand

Seat two red and two blue molecules on a square of four seats. There are six ways. In four of them the colors sit side by side, with two red–blue contacts. In the other two they sit on the diagonals, with four red–blue contacts.

If nobody cares, all six ways are equally likely, and the colors sit side by side in $4$ of $6$ cases, or $67$ percent. Now let each red–blue contact cost $1\,k_BT$. The weights become $4e^{-2}=0.54$ and $2e^{-4}=0.04$. Side by side now takes $94$ percent.

So a small dislike sorts the molecules, even among four. It also shows a weak spot. The next step pretends that the molecules do *not* sort themselves. We will use it, because it is simple, and repair it in the next article.

### The random mixture

Assume that the seats are filled at random. A molecule of species 1 has on average $zx_2$ neighbors of species 2. With

$$
\chi=\frac{z\,\Delta\varepsilon}{k_BT}
$$

the free energy of mixing per mole is

$$
\boxed{\frac{\Delta G_{\rm mix}}{RT}=x_1\ln x_1+x_2\ln x_2+\chi x_1x_2}.
$$

This is the **regular solution**. The activity coefficients follow by differentiation: $\ln\gamma_1=\chi x_2^2$ and $\ln\gamma_2=\chi x_1^2$. A molecule surrounded by its own kind has $\gamma=1$. A lonely one has $\gamma=e^\chi$.

## When do two liquids separate?

The mixing entropy is at most $R\ln2$. The energy cost grows with $\chi$. For small $\chi$ the free energy curve bends upward everywhere, and any composition is stable. For large $\chi$ it has a hump in the middle, and a [common tangent](why-a-fluid-splits-in-two.html#a-splitting-that-lowers-the-free-energy) touches it at two compositions. Exactly as a cold fluid splits into dense and thin parts, a mixture splits into two solutions.

At the border the curvature at $x=\tfrac12$ vanishes. Since the second derivative is $1/x_1+1/x_2-2\chi$, the critical value is

$$
\boxed{\chi_c=2}.
$$

An unlike contact must cost about $2k_BT/z$ to separate two liquids. This is only a third of $k_BT$ with six neighbors. **Small preferences, repeated for many neighbors, become large effects.** Heating lowers $\chi$ and usually helps mixing.

## Long molecules

Now let one species be a chain of $n$ units that occupies $n$ seats in a row. Chains have the same contacts as before, but much less freedom. A chain is one mover, although it fills $n$ seats. Paul Flory and Maurice Huggins found independently in the early 1940s that the volume fraction $\phi$ replaces the mole fraction:

$$
\boxed{\frac{\Delta G_{\rm mix}}{k_BT\,(\text{seats})}=\frac{\phi}{n}\ln\phi+(1-\phi)\ln(1-\phi)+\chi\,\phi(1-\phi)}.
$$

The factor $1/n$ says it all. The chain contributes almost no entropy. The critical value drops from $2$ to

$$
\chi_c=\tfrac12\left(1+\frac1{\sqrt n}\right)^2,
$$

which approaches $\tfrac12$ for long chains in a solvent. If both species are long, the factor $1/n$ appears twice, and $\chi_c$ falls to $2/n$. Two polymers separate for the slightest dislike. This is why recycled plastics must be sorted.

<details class="scientific-extension">
<summary>Mathematics: where the volume fractions come from</summary>

Place the chains one after another on a lattice with $M$ seats. For chain number $j+1$, the first unit has $M-nj$ free seats. Each following unit must be next to the previous one. It has about $z-1$ places, each free with probability $(M-nj)/M$. The number of ways for the whole chain is therefore proportional to $(M-nj)^n/M^{n-1}$. Multiply over all $N_2$ chains, divide by $N_2!$ because chains are identical, and use Stirling's formula. Subtract the entropy of the pure, disordered polymer. What remains is

$$
\frac{\Delta S_{\rm mix}}{k_B}=-N_1\ln\phi_1-N_2\ln\phi_2 .
$$

Dividing by $M$ and using $N_2=M\phi/n$ gives the stated form. The step that says a seat is free with the average probability is the same averaging as in van der Waals theory.

</details>

{{experiment:mixing-on-a-lattice}}

## Worked example: will benzene dissolve rubber?

The cost of unlike contacts can be estimated from the pure liquids. The energy of vaporization per volume measures how strongly a liquid holds together. Its square root is the **solubility parameter** $\delta$. The geometric mean rule then gives $\chi\approx v(\delta_1-\delta_2)^2/(RT)$, plus about $0.34$ for effects the lattice misses in polymers.

1. **Reason.** Natural rubber is a hydrocarbon with weak attractions. Benzene is similar and should dissolve it. Water and ethanol, with hydrogen bonds, should not.
2. **Calculate.** Typical values are $\delta=16.6$ for rubber, $18.8$ for benzene, and $26.5\,\mathrm{MPa^{1/2}}$ for ethanol. For benzene with $v=89\,\mathrm{cm^3/mol}$, $v(\delta_1-\delta_2)^2/(RT)=89\times4.84/2479=0.17$, so $\chi\approx0.51$. For ethanol $59\times98/2479=2.3$, so $\chi\approx2.7$.
3. **Compare.** The border is $0.5$ for a long chain. Benzene is at the edge and swells or dissolves rubber. Ethanol is far beyond it.
4. **Judge.** The estimate sorts good solvents from bad ones. It cannot decide close cases.

## What this picture leaves out

- **Preferences in seating.** Molecules that like each other do not sit at random. This is the subject of the next article.
- **Hydrogen bonds.** Unlike partners may attract more than either like pair. Then $\chi<0$, and the geometric mean rule fails. Acetone and chloroform are the classic pair.
- **Compressibility.** Some solutions separate when *heated*, because the free volumes of solvent and polymer differ. A full lattice cannot show this. SAFT can.

## Right for the wrong reason?

**You see:** two liquids mix completely when they are heated.

**A rival to "entropy wins":** hot molecules move faster and stir better.

Stirring changes the speed and not the final state. Wait longer at the low temperature. If they still do not mix, it was not a matter of speed. Better still, look for pairs that *separate* when heated, such as some polymers in water. The simple lattice with a fixed $\chi$ cannot do this. Such a system tells you that $\chi$ itself contains entropy.

## Test your intuition

Answer each question in words before opening the reply.

**Two liquids have very strong but equal attractions among their own molecules and the same between unlike ones. Do they mix?**

<details><summary>Compare your reasoning</summary>

Yes. The strength cancels. Only the difference between unlike and like contacts costs energy, and here it is zero.

</details>

**Why does polymerizing a solvent-soluble monomer often make the product fall out of solution?**

<details><summary>Compare your reasoning</summary>

The contacts stay the same, so $\chi$ does not change. The chain has far less mixing entropy than its separate units, and the critical value of $\chi$ drops from $2$ toward $\tfrac12$.

</details>

**A drop of oil in water contains a tiny amount of dissolved water. Can that amount ever be zero?**

<details><summary>Compare your reasoning</summary>

No. The mixing entropy falls infinitely steeply near zero concentration. A little mixing always lowers the free energy.

</details>
