<!-- Logarithmic multiplicity and entropy | Develop entropy from the additivity of logarithmic multiplicity and compare exact and limiting shell counts. -->
**Play first.** You double a system. What happens to the number of arrangements, and what happens to its logarithm? Guess, then add units one by one in the [first experiment](../lab/logarithmic-multiplicity.html). If you want to see how entropy measures freedom before you meet the formulas, spend ten minutes [bending a distribution](playing-with-probability.html#bend-it).

## In plain words

A bicycle lock with three dials has 1000 codes. Put two such locks on one bicycle, and there are $1000\times1000$, or a million, combinations. The codes *multiplied*, but the dials simply *added*: $3+3=6$.

Entropy counts dials. The number of arrangements $\Omega$ is the number of codes. Its logarithm tells how many independent choices are still open. That is why we take the logarithm: two systems side by side should have twice the entropy of one, just as they have twice the mass.

**Get a feeling for the size.** Ten coins have $2^{10}\approx10^3$ arrangements, so ten coins are worth about three decimal dials. A mole of two-state units has $10^{1.8\times10^{23}}$ arrangements. Nobody can picture that number. Its logarithm, multiplied by Boltzmann's constant, is only $5.8\ \mathrm{J\,K^{-1}}$. A hopeless count has become something that fits on a data sheet.

You may have heard that entropy is disorder. Freedom is the better picture. **Entropy measures how much a system can still do without your noticing.**

## A measure that adds {#1-a-more-useful-measure-of-multiplicity}

We found that energy goes where the number of ways is largest. But this number is hard to handle. For ten units it is in the hundreds. For a grain of salt it has far more *digits* than there are people on Earth. And it *multiplies*: two identical bodies side by side have $\Omega\times\Omega$ ways. Everything else that we measure about them, such as mass, volume, and energy, simply doubles.

So let us look for a function $L(\Omega)$ that adds when the numbers of ways multiply,

$$
L(\Omega_1\Omega_2)=L(\Omega_1)+L(\Omega_2),
$$

and grows when $\Omega$ grows. Is there more than one?

Compare $\Omega$ and a slightly larger number $\Omega(1+\delta)$. The rule says $L(\Omega(1+\delta))-L(\Omega)=L(1+\delta)$. The right side does not contain $\Omega$ at all. **Increasing the number of ways by one percent adds the same amount, whether there were ten ways or $10^{100}$.** So the slope of $L$ must be proportional to $1/\Omega$, and the function with this slope is the logarithm:

$$
L(\Omega)=C\ln\Omega .
$$

There is no other choice, except for the constant $C$. If only one way exists, $L=0$. No freedom, no entropy.

{{experiment:logarithmic-multiplicity}}

## Entropy {#2-entropy-and-statistical-preference}

The constant only sets the unit. History chose it so that the result fits the temperature scale and the joule:

$$
\boxed{S=k_B\ln\Omega},\qquad k_B=1.380649\times10^{-23}\ \mathrm{J/K}.
$$

This is **entropy**. Three things are worth saying slowly.

- **It belongs to a description.** $\Omega$ counts the microstates that fit what we have specified, for example the energy and the number of units. Specify more, and fewer remain.
- **It is not mysterious.** $S/k_B$ is a pure number, the logarithm of a count. We could have done all of physics without $k_B$ by measuring temperature in joules.
- **It is additive**, as long as the two parts are independent. That is what we built it for.

Turn the definition around, $\Omega=e^{S/k_B}$. At equilibrium, probabilities are shares of ways. So two macrostates of the same isolated system compare as

$$
\boxed{\frac{P_{II}}{P_I}=e^{(S_{II}-S_I)/k_B}}.
$$

| $\Delta S/k_B$ | How much more likely |
|---:|---:|
| $1$ | $2.7$ times |
| $5$ | $150$ times |
| $10$ | $22{,}000$ times |
| $100$ | $2.7\times10^{43}$ times |

In everyday units, $\Delta S=1\ \mathrm{J/K}$ means $\Delta S/k_B\approx10^{23}$. The odds are then not written with $43$ digits but with $3\times10^{22}$ digits. This is why we never see a visible drop of entropy in an isolated system, and why a rule about probability can feel like an iron law.

{{experiment:entropy-probability-ratio}}

## The entropy of a crowd of two-state units {#3-entropy-of-the-two-state-system}

Now calculate one. A crowd of $N$ units holds $n$ portions of energy:

$$
\frac{S}{k_B}=\ln\frac{N!}{n!\,(N-n)!}.
$$

Nobody wants to compute the factorial of $10^{23}$. But its logarithm is a sum, $\ln m!=\ln1+\ln2+\dots+\ln m$, and for large $m$ a sum is an area. The area under $\ln t$ from $0$ to $m$ is $m\ln m-m$. This is **Stirling's approximation**. Already for $m=100$ it is right within one percent.

Insert it three times. The single terms cancel, because $N=n+(N-n)$. With the excited fraction $x=n/N$,

$$
\boxed{\frac{S}{Nk_B}=h(x)=-x\ln x-(1-x)\ln(1-x)}.
$$

Read the curve.

- **At $x=0$ and $x=1$** it is zero. All units do the same, and there is one way.
- **At $x=\tfrac12$** it has its peak, $\ln2=0.69$. Each unit keeps one free yes-or-no choice.
- **At the ends it is infinitely steep.** The very first portion of energy brings an enormous gain in freedom. The ten-millionth brings little. Keep this in mind. The steepness of this curve is about to become temperature.

{{experiment:finite-shell-entropy}}

## Worked example: why is nothing perfectly pure?

A crystal has $N$ sites. How much entropy does it gain if one site in a hundred holds a foreign atom, and what about one in ten thousand?

1. **Reason.** A site is a two-state unit: own atom or foreign atom. The curve is steep near $x=0$, so even a trace should bring a noticeable entropy.
2. **Calculate.** $h(0.01)=0.056$, which is $0.47\ \mathrm{J/(mol\,K)}$. And $h(0.0001)=0.0010$, or $0.0085\ \mathrm{J/(mol\,K)}$.
3. **Per foreign atom.** Divide by the amount. At one percent each mole of foreign atoms brings $47\ \mathrm{J/K}$. At one in ten thousand it brings $85\ \mathrm{J/K}$. **The rarer the stranger, the more freedom each one enjoys**, because it has more sites to itself.
4. **Judge.** To clean the crystal, we must take this freedom away again. Each further factor of ten in purity makes the remaining strangers harder to remove. That is one reason why silicon for computer chips is so expensive, and why no material is ever perfectly pure.

## What we have, and what is missing

Entropy is the logarithm of the number of ways. It adds, and differences in it decide what we see. Two questions are open. Can entropy ever go down? And what does its *slope* mean? We take the first one next.

## Right for the wrong reason?

**You see:** you add energy to a crowd of two-state units, and its entropy rises.

**Your explanation:** more energy means more entropy.

**A rival:** the energy only opened more arrangements. If there were fewer arrangements at a higher energy, the entropy would fall.

**What would decide?** Keep adding energy. Once more than half of the units are excited, there are fewer and fewer ways to place the remaining unexcited ones. The entropy *falls* while the energy rises. With all units excited, one arrangement is left and the entropy is zero. For a gas, whose energy has no upper limit, you would never have noticed the difference.

## Test your intuition

**The number of arrangements of a huge system doubles. How much does its entropy rise?**

<details><summary>Compare your reasoning</summary>

By $k_B\ln2\approx10^{-23}\ \mathrm{J\,K^{-1}}$, whatever the size. It is one more yes-or-no choice. You could never measure it in a glass of water.

</details>

**A hundred coins: does it make much difference for the entropy whether you know that exactly 50 show heads?**

<details><summary>Compare your reasoning</summary>

Surprisingly little. With no knowledge, $S/k_B=100\ln2=69.3$. With 50 heads it is $\ln\binom{100}{50}=66.8$. You learned the total, but almost all of the freedom is in *which* coins show heads. This is why different ways to fix the energy agree for large systems.

</details>

**Is a shuffled deck of cards higher in entropy than a sorted one?**

<details><summary>Compare your reasoning</summary>

The question is not complete. Each single order is one arrangement. "Sorted" names one order, and "shuffled" names nearly all of them. The entropy belongs to the description, and not to the pile of cards on the table.

</details>
