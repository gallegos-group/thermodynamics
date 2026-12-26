<!-- Ions in solution | Follow an ion and its cloud of opposite charge, derive the Debye length, and find why salt changes everything. -->
**Play first.** Put one positive ion in salt water. How far away can another ion still feel it? Now add more salt. Does the ion reach farther or less far? Choose, then [add salt](../lab/mixtures.html#ions-and-their-clouds).

## In plain words

A famous person walks through a town. People gather around. From the far side of the square you no longer see the star. You see a crowd, and it does not interest you any more.

A positive ion in salt water has the same fate. Negative ions come a little closer, and positive ones keep a little away. Together the ion and its crowd are neutral. **From a distance, there is nothing to feel.** A force without an end has become a short one.

How large is the crowd? For simple salts in water there is a handy rule. Divide $0.30$ nm by the square root of the concentration in mol/L.

| Water | Salt (mol/L) | Size of the cloud (nm) |
|---|---:|---:|
| Weak salt water | 0.01 | 3 |
| Body fluids | about 0.15 | 0.8 |
| Seawater | about 0.7 | 0.4 |

More salt means more people who can join the crowd, so a smaller crowd is enough. In the sea an ion hides behind a cloud that is hardly larger than a water molecule. This is why river mud sinks when the river meets the sea. The particles were kept apart by their charge, and suddenly they no longer feel it.

## A force that does not stop

Neutral molecules feel each other over a diameter or two. Ions are different. Their energy falls only as $1/r$. A single ion acts on many shells of others at once, and a virial expansion in pairs fails: its integral does not converge. How can a salt solution have ordinary properties at all?

First ask why salt dissolves. In vacuum two unit charges at a distance of $0.3\,\mathrm{nm}$ are bound by $190\,k_BT$. Water molecules turn their dipoles toward the ions and reduce the energy by a factor of about $80$. What remains is about $2.4\,k_BT$. Mixing entropy can beat that. A useful measure is the distance at which the energy of two unit charges equals $k_BT$:

$$
\ell_B=\frac{e^2}{4\pi\epsilon_0\epsilon_r k_BT}=0.71\,\mathrm{nm}\quad\text{in water at }25\,^\circ\mathrm C.
$$

This **Bjerrum length** is $56\,\mathrm{nm}$ in vacuum.

## Every ion has a cloud

Look around a positive ion in solution. Negative ions come a little closer than average, and positive ones stay a little farther away. On average the ion is surrounded by a cloud of opposite charge. From far away the ion and its cloud cancel. **The solution hides its own charges.** This is called screening, and it turns a long force into a short one.

How large is the cloud? Two tendencies compete, as always. The electric energy pulls the counterions in. Entropy spreads them out. Use the Boltzmann factor for the ions in the average potential $\psi(r)$ of the cloud. For weak potentials the exponential becomes a straight line, and the solution is

$$
\boxed{\psi(r)=\frac{ze}{4\pi\epsilon_0\epsilon_r}\,\frac{e^{-r/\lambda_D}}{r},\qquad
\lambda_D=\frac{1}{\sqrt{8\pi\ell_BI}}}.
$$

The **Debye length** $\lambda_D$ is the thickness of the cloud. It depends on the ionic strength $I=\tfrac12\sum_ic_iz_i^2$, given here as a number per volume. More salt gives a thinner cloud. In water at $25\,^\circ\mathrm C$

$$
\lambda_D\approx\frac{0.30\,\mathrm{nm}}{\sqrt{I/(\mathrm{mol/L})}} .
$$

| Solution | Ionic strength (mol/L) | Debye length (nm) |
|---|---:|---:|
| Very pure water | $10^{-7}$ | $960$ |
| Tap water | $0.005$ | $4$ |
| Blood | $0.15$ | $0.8$ |
| Seawater | $0.7$ | $0.4$ |

<details class="scientific-extension">
<summary>Mathematics: deriving the cloud</summary>

Let $\psi(r)$ be the average potential around a chosen ion. The other ions follow Boltzmann factors, so the charge density is $\rho_e=\sum_iz_iec_i\,e^{-z_ie\psi/(k_BT)}$. For small potentials expand to first order. The constant term vanishes because the solution is neutral, which leaves $\rho_e=-\psi\sum_iz_i^2e^2c_i/(k_BT)$.

The Poisson equation of electrostatics connects potential and charge: $\nabla^2\psi=-\rho_e/(\epsilon_0\epsilon_r)$. Together,

$$
\frac1r\frac{d^2(r\psi)}{dr^2}=\frac{\psi}{\lambda_D^2},\qquad \frac1{\lambda_D^2}=\frac{e^2\sum_ic_iz_i^2}{\epsilon_0\epsilon_rk_BT}=8\pi\ell_BI .
$$

The solution that vanishes far away is $\psi\propto e^{-r/\lambda_D}/r$. Close to the ion it must become the potential of a bare charge, which fixes the constant.

</details>

## The cloud lowers the free energy

An ion likes its cloud. The cloud acts like an opposite charge at the distance $\lambda_D$. Building it up lowers the free energy of the ion, and its activity coefficient falls below one:

$$
\boxed{\ln\gamma_\pm=-|z_+z_-|\,\frac{\ell_B}{2\lambda_D}\propto-\sqrt I}.
$$

**Check it by hand** for $0.01\,\mathrm{mol/L}$ of table salt. The cloud is $3.0\,\mathrm{nm}$ thick. An opposite charge at that distance is worth $0.71/3.0=0.23\,k_BT$. Take half of it, $0.12$, because the cloud had to be built. Then $\gamma=e^{-0.12}=0.89$. Measurements give $0.90$. The ion is held back by about ten percent.

This is the limiting law of Peter Debye and Erich Hückel (1923). The square root was the surprise. No expansion in powers of concentration can produce it. It is the mark of a long-range force, in which each ion interacts with a whole cloud instead of single partners.

In practical units at $25\,^\circ\mathrm C$ it reads $\log_{10}\gamma_\pm=-0.51\,|z_+z_-|\sqrt I$. When the cloud becomes as thin as the ions are large, the finite size $a$ matters, and the expression is divided by $1+a/\lambda_D$.

<details class="scientific-extension">
<summary>Mathematics: where the factor of one half comes from</summary>

Expand the potential near the ion: $\psi\approx\dfrac{ze}{4\pi\epsilon_0\epsilon_r}\left(\dfrac1r-\dfrac1{\lambda_D}\right)$. The second term is the constant potential that the cloud creates at the position of the ion. Charge the ion gradually from zero to $ze$. The cloud grows in proportion, so the work is half of the final charge times the final potential:

$$
\mu^{\rm cloud}=-\frac{z^2e^2}{8\pi\epsilon_0\epsilon_r\lambda_D}=-k_BT\,\frac{z^2\ell_B}{2\lambda_D}.
$$

This equals $k_BT\ln\gamma$ for one ion. Averaging over both ions of a salt with neutrality gives the factor $|z_+z_-|$.

</details>

{{experiment:ions-and-their-clouds}}

## Worked example: does table salt help a mineral to dissolve?

Barium sulfate dissolves very slightly in water, until $\gamma_\pm^2c^2$ reaches a constant. What happens if you add table salt that has no ion in common with it?

1. **Reason.** The added ions join the clouds. The clouds become denser, and each barium and sulfate ion becomes more comfortable in solution. More will dissolve.
2. **Calculate.** At an ionic strength of $0.01\,\mathrm{mol/L}$ the limiting law gives $\log_{10}\gamma_\pm=-0.51\times4\times0.1=-0.20$, so $\gamma_\pm=0.62$. In very dilute solution $\gamma_\pm\approx1$.
3. **Conclude.** The solubility rises by a factor of about $1/0.62=1.6$. The charges of two enter as a product of four. This is why hardness minerals behave so differently from table salt.

## Rivers, milk, and batteries

Clay particles in a river carry negative charge and repel each other. In fresh water their clouds are thick, and the particles stay apart. Where the river meets the sea, the clouds shrink to less than a nanometer. The particles can then come close enough for ordinary attraction to hold them. They settle and build a delta. Adding acid to milk removes charges from its protein particles and makes it curdle.

## Where the theory ends

The limiting law is exact at very low concentration. In practice it is good up to about $0.01\,\mathrm{mol/L}$ for singly charged ions. Above $0.1\,\mathrm{mol/L}$ activity coefficients level off and rise again, because ions have size and hold on to water molecules. Engineering models such as Pitzer's equations or electrolyte NRTL add fitted short-range terms to the Debye–Hückel term. They follow the familiar pattern: a derived core and an empirical correction.

## Right for the wrong reason?

**You see:** adding salt lowers the activity coefficient of the ions, in agreement with Debye and Hückel.

**A rival:** some of the ions have paired up, so there are fewer of them.

Both lower the activity. Compare salts of the same charge type at high dilution. The cloud of charge depends only on the charges and the concentration, so all such salts must fall on one curve. Pairs depend on which ions they are. At high dilution they fall together. For ions with two or three charges, or in solvents less polar than water, the pairs are real, and you need both ideas.

## Test your intuition

Answer each question in words before opening the reply.

**Why does adding salt make DNA strands pair more easily?**

<details><summary>Compare your reasoning</summary>

Both strands are negatively charged and repel each other. Salt makes the clouds thinner and screens the repulsion.

</details>

**The limiting law contains the product of charges. How does the effect in a magnesium sulfate solution compare with sodium chloride at the same molar concentration?**

<details><summary>Compare your reasoning</summary>

The product of charges is four instead of one, and the ionic strength is four times larger, which doubles the square root. The logarithm of the activity coefficient is eight times larger.

</details>

**Would table salt dissolve in hexane? Use the Bjerrum length.**

<details><summary>Compare your reasoning</summary>

Hexane has $\epsilon_r\approx2$, so $\ell_B\approx28\,\mathrm{nm}$. Ions in contact would be bound by almost a hundred $k_BT$. Mixing entropy cannot pay that price.

</details>
