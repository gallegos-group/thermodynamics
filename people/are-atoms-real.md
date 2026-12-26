<!-- Are atoms real? | Weigh two centuries of evidence for molecules, and use Perrin’s own counts to find how many there are. -->
## An idea that was useful before it was believed

You have probably been told since childhood that matter is made of atoms. In 1900 a distinguished chemist could still doubt it. The doubt was reasonable, because nobody had seen an atom, weighed one, or counted them. This story asks what kind of evidence should make a person change their mind.

## 1738: a picture without a number

[Daniel Bernoulli](daniel-bernoulli.html) imagined air as a crowd of tiny particles striking the walls of its container. If the volume is halved, the impacts come twice as often and the pressure doubles. If the particles move faster, the pressure grows as the square of their speed.

**The picture explains Boyle's law. Why did it convince almost nobody?**

<details><summary>Compare your reasoning</summary>

Boyle's law was already known, so the picture explained an old fact and predicted nothing that could be checked. Rival pictures, such as particles that repel each other at rest, explained it too. There was no way to learn the speed, the size, or the number of the particles.

</details>

## 1811 to 1860: counting without knowing the count

[Amedeo Avogadro](amedeo-avogadro.html) proposed that equal volumes of gases contain equal numbers of molecules. This gave the relative masses of molecules by weighing gases. It did not say how many there are. Half a century passed before chemists agreed to use it.

In 1845 [John James Waterston](john-james-waterston.html) sent the Royal Society a theory in which all molecules in a mixture share the same average kinetic energy. A referee called it nonsense, and it stayed in the archive until 1892. [James Clerk Maxwell](james-clerk-maxwell.html) reached similar results independently and gave the distribution of molecular speeds.

## 1865: the first size

[Josef Loschmidt](josef-loschmidt.html) found a way to make two ordinary measurements speak together. Let molecules have diameter $d$ and number density $n$.

- The distance between collisions, the mean free path $\ell$, becomes shorter when molecules are larger or more numerous. It depends on $nd^2$.
- When the gas is condensed, the molecules nearly touch. The ratio of liquid volume to gas volume depends on $nd^3$.

**You know both $nd^2$ and $nd^3$. What can you find?**

<details><summary>Compare your reasoning</summary>

Divide them. The number density cancels and the diameter remains, and then either relation gives $n$. Loschmidt used $d=8\varepsilon\ell$, with $\varepsilon=8.66\times10^{-4}$ for the ratio of volumes and $\ell=140\,\mathrm{nm}$. The result is $0.97\,\mathrm{nm}$.

The modern value is near $0.3\,\mathrm{nm}$. Air had not yet been liquefied, so he had to estimate the density of its liquid. An answer within a factor of three, for something nobody could see, was a triumph.

</details>

## 1900: a good reason to doubt

Wilhelm Ostwald and Ernst Mach still objected. Thermodynamics relates heat, work, and chemical change with great accuracy, and it never mentions molecules. Why add invisible objects to a theory that works without them?

**Is this a bad argument?**

<details><summary>Compare your reasoning</summary>

It is a serious one. A theory should not contain parts that make no difference. The way to answer it is to find a phenomenon that thermodynamics alone says should not happen and that molecules predict in detail. That phenomenon had already been seen, in 1827, by a botanist.

</details>

## 1905: something thermodynamics cannot explain

Robert Brown had seen tiny grains in water move without rest. In a fluid at equilibrium, classical thermodynamics expects no spontaneous motion at all.

[Albert Einstein](albert-einstein.html) predicted the size of the effect. A grain is struck by molecules from all sides, and the impacts do not cancel exactly. It wanders, and its typical displacement grows as the square root of time. For a grain one micrometer across in water he predicted about six micrometers in one minute. That can be seen in a microscope. [Marian Smoluchowski](marian-smoluchowski.html) reached the same picture in 1906 by adding up random kicks.

**Critics said that a grain is hit by so many molecules that the kicks must average to zero. What is wrong with that?**

<details><summary>Compare your reasoning</summary>

The average is zero, and the sum of a finite number of kicks usually is not. After $n$ random steps the typical distance from the start grows as $\sqrt n$. The [counting article](../concepts/counting-and-fluctuations.html) finds the same square root for coins. The more tosses you make, the closer the fraction of heads comes to one half and the larger the typical excess of heads becomes.

</details>

## 1908: count them yourself

[Jean Perrin](jean-perrin.html) wanted a direct count. If a visible grain has the same average kinetic energy as a molecule, a suspension of grains should form an atmosphere of its own, thick at the bottom and thin at the top. The [barometric argument](../concepts/matter-crossing-a-boundary.html) gives

$$
n(h)=n(0)\,e^{-m_{\rm eff}gh/(k_BT)} .
$$

He used grains of gamboge with a radius of $0.212\,\mathrm{\mu m}$, denser than water by $0.207\,\mathrm{g/cm^3}$, and counted about 13,000 of them:

| Height ($\mathrm{\mu m}$) | 5 | 35 | 65 | 95 |
|---|---:|---:|---:|---:|
| Relative number | 100 | 47 | 22.6 | 12 |

**Look at the table before calculating. What pattern shows that the law is exponential?**

<details><summary>Compare your reasoning</summary>

Each step of 30 micrometers multiplies the number by nearly the same factor, close to one half. The ratios are $0.47$, $0.48$, and $0.53$. An exponential is the only law in which equal steps give equal factors.

</details>

**Now find the number of molecules in a mole. Take the temperature as 293 K.**

<details><summary>Work it through</summary>

The volume of a grain is $\tfrac43\pi(0.212\times10^{-6})^3=3.99\times10^{-20}\,\mathrm{m^3}$. Its effective mass, after subtracting the water it displaces, is $207\times3.99\times10^{-20}=8.3\times10^{-18}\,\mathrm{kg}$.

The number falls by half in about $29\,\mathrm{\mu m}$, so $m_{\rm eff}g(29\times10^{-6})=k_BT\ln2$. This gives

$$
k_B=\frac{(8.3\times10^{-18})(9.81)(29\times10^{-6})}{(293)(0.693)}\approx1.2\times10^{-23}\,\mathrm{J/K}.
$$

Divide the gas constant by this: $N_A=R/k_B\approx7\times10^{23}$ per mole. Perrin reported $7.05\times10^{23}$ from this series. The accepted value is $6.02\times10^{23}$.

</details>

Compare the heights. Air thins to half in about $5.5\,\mathrm{km}$. Perrin's grains do so in $29\,\mathrm{\mu m}$, about two hundred million times less. The grain is heavier than an air molecule by about the same factor. One law covers both.

## Why this settled it

Perrin's value was 17 percent too high, and it still ended the argument. The reason is that so many unrelated methods agreed. The settling of grains, their wandering, the blue of the sky, and radioactivity all gave nearly the same number. If molecules were a fiction, there would be no reason for that.

In 1909 Ostwald wrote in the preface to his textbook that experiments had now provided evidence for "the discrete or grained nature of matter", and he accepted atoms.

**Ostwald had opposed atoms for years. Should his change of mind lower your opinion of him?**

<details><summary>Compare your reasoning</summary>

It should probably raise it. He had said what was missing, and when it arrived he said so in print. Mach was not won over in the same way. It is worth asking which of your own beliefs you could state in a form that evidence could overturn.

</details>

## Carry it further

1. Bernoulli, Avogadro, Loschmidt, and Perrin each added something the one before lacked. Name each addition in a few words.
2. Perrin needed grains of equal size. Predict what the table would look like if half the grains had twice the radius.
3. Would heavier grains or lighter grains be better for the experiment? What limits you at each extreme?
