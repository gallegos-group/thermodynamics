<!-- When opposite chains meet | Mix two charged polymers and find a liquid within a liquid. Derive its phase diagram and test two rival stories about why it forms. -->
**What to bring.** [Liquids on a lattice](liquids-on-a-lattice.html) for long chains, the [energy of the ion cloud](ions-in-solution.html#the-cloud-lowers-the-free-energy), and the [common tangent](why-a-fluid-splits-in-two.html).

## In plain words

Take a strip of tape with a very weak glue. One square millimeter holds almost nothing. A long strip holds well, because all of its parts work together.

A long chain in water is such a strip. Suppose that one unit gains only $0.1\,k_BT$ when it lies beside a chain of opposite charge. For a single unit this is nothing. The factor is $e^{0.1}=1.1$, and thermal motion laughs at it. But tie 100 units together, and the chain gains $10\,k_BT$. The factor is $e^{10}=22{,}000$. **Weak and many beats strong and few.**

So long chains of opposite charge gather, although each contact is feeble. And because each contact is feeble, every single one can open and close easily. The chains stay together and still slide past each other. That is not a solid lump. It is a liquid.

Now add table salt. Its small ions also like opposite charges, and there are very many of them. They offer each unit another partner. The gain per unit falls a little, say from 0.1 to 0.02. For the chain it falls from 10 to 2, and the liquid dissolves.

## Two clear solutions make a cloudy one

Dissolve gelatin in water. Dissolve gum arabic in another glass. Both are clear. Pour them together at the right acidity, and the mixture turns milky. After some time a syrupy liquid collects at the bottom. It contains nearly all of the polymer, and most of it is still water.

[Tiebackx reported this in 1911. Bungenberg de Jong and Kruyt studied it in the 1920s and named it complex coacervation](https://pubs.rsc.org/en/content/articlehtml/2025/mh/d4mh01840k). Today such droplets are used to wrap flavors and drugs. They inspire [glues that work under water](https://pmc.ncbi.nlm.nih.gov/articles/PMC3130813/), and they help us think about droplets without membranes in living cells.

**The puzzle.** One polymer is positively charged and the other negatively. Opposite charges attract, so they should form a solid lump. Why do we get a liquid? And why does table salt dissolve it?

## What do the chains gain?

Take the ideas one at a time.

**Mixing.** Chains hardly gain anything by spreading out. A chain with $N$ units has the [mixing entropy of one molecule](liquids-on-a-lattice.html), so each unit has only $1/N$ of it. A weak attraction per unit is enough to gather long chains.

**Clouds.** In a solution of opposite charges each charge has a cloud of the other sign, and the [cloud lowers the free energy](ions-in-solution.html#the-cloud-lowers-the-free-energy). The denser the charges, the closer the cloud. For Debye and Hückel's cloud the free energy per volume is

$$
\frac{F_{\rm cloud}}{Vk_BT}=-\frac{1}{12\pi\lambda_D^3}\propto-(\text{concentration of charges})^{3/2}.
$$

The power $3/2$ is the point. It is larger than one. Doubling the concentration *more* than doubles the gain, so charges prefer to be concentrated.

For simple salt this effect is too weak against the mixing entropy. Tie the charges into long chains, and the mixing entropy nearly disappears. The clouds win.

## The free energy of Voorn and Overbeek

In 1957 Jan Theodoor Overbeek and his student Voorn put these two ideas together. Divide the solution into sites of the size of a water molecule. Let $\phi_p$ be the share of both polymers together, $\phi_s$ that of the salt ions, and $\phi_w$ that of water. With $\sigma$ charges per polymer unit,

$$
\boxed{\frac{F}{k_BT}=\frac{\phi_p}{N}\ln\phi_p+\phi_s\ln\phi_s+\phi_w\ln\phi_w-\alpha\left(\sigma\phi_p+\phi_s\right)^{3/2}}\quad\text{per site.}
$$

Three terms count arrangements and one counts clouds. For water at room temperature $\alpha$ is about $4$. It is not a fitted number: it follows from the Bjerrum length $\ell_B$ and the size $b$ of a site,

$$
\alpha=\frac{(4\pi\ell_B/b)^{3/2}}{12\pi} .
$$

<details class="scientific-extension">
<summary>Mathematics: from the cloud to α, and three conditions for two phases</summary>

With $\phi$ the share of sites with a charge, the number of charges per volume is $\phi/b^3$, and $1/\lambda_D^2=4\pi\ell_B\phi/b^3$. The free energy per site is $-b^3/(12\pi\lambda_D^3)=-(4\pi\ell_B/b)^{3/2}\phi^{3/2}/(12\pi)$. With $\ell_B=0.71\,\mathrm{nm}$ and $b=0.31\,\mathrm{nm}$ this gives $\alpha=4.1$.

The factor $1/(12\pi)$ differs from the $1/(8\pi)$ that one would get from the energy of the final cloud, since the cloud is built up while the charges are switched on.

In both phases three things must agree: the chemical potential of the polymer, that of the salt, and the osmotic pressure. Both phases are neutral, and the two polymers are taken as mirror images. Our experiment fixes the salt in a large bath, finds for each $\phi_p$ the salt that balances the bath, and then draws the common tangent in $\phi_p$ alone.

</details>

{{experiment:when-opposite-chains-meet}}

## Read the diagram

- **A liquid, mostly water.** In the default case the droplet contains about $11$ percent polymer. The chains gather until crowding and the loss of mixing entropy balance the clouds.
- **Salt dissolves it.** Salt ions make clouds of their own, everywhere. The chains then gain little by meeting. Above a certain salt concentration only one phase remains.
- **Length helps, with a limit.** Longer chains resist more salt, and their number in the watery phase falls by many powers of ten.

**Worked example: why chains, and not salt?** Take $\phi_p=0.11$ and $\sigma=0.22$.

1. Charges fill $\sigma\phi_p=0.024$ of the sites. The clouds give $4.1\times0.024^{3/2}=0.015\,k_BT$ per site.
2. Per polymer unit this is $0.015/0.11=0.14\,k_BT$. It looks like nothing.
3. A chain of $300$ units gains $42\,k_BT$. Its mixing entropy in the dilute phase is worth perhaps $10$ to $15\,k_BT$. The chain stays.
4. A single ion with the same cloud would gain $0.6\,k_BT$ and lose several $k_BT$ of freedom. It leaves.

Compare this with [polymers in a plastic bag](molecules-that-are-chains.html). The rule is the same: weak bonds, many of them, on one string.

## Two stories, and evidence

Ask a room of scientists why coacervates form, and you will hear two answers.

**Story A: clouds.** The charges gain by being close to each other. This is the theory above.

**Story B: released ions.** A strongly charged chain does not travel alone. Its own counterions stay near it. When two opposite chains pair up, they replace each other's counterions, which escape into the solution and gain entropy.

Do a calculation for story B. Let a pair of chains release $130$ ions. If the ions go from a local concentration of $1\,\mathrm{mol/L}$ into a solution of $0.01$, each gains $\ln100=4.6\,k_BT$. In a solution of $1\,\mathrm{mol/L}$ they gain nothing. So story B also predicts that **salt dissolves the droplet**. The main observation fits both stories.

**Look for a difference.** Measure heat. If attraction between charges drives the process, it should give off heat, you might think. Experiments find little heat, and entropy dominates. Does this settle the matter for story B?

Not so fast. The strength of electric forces in water depends on temperature. Water screens less well when it is warm, because its molecules turn more and more freely. The product $\epsilon_rT$ *falls* on heating, and $\ell_B$ grows. A free energy that becomes more negative on heating belongs, by the rules of thermodynamics, to entropy.

<details class="scientific-extension">
<summary>Mathematics: an electric attraction made of entropy</summary>

The cloud term is $F/(k_BT)\propto-(\epsilon_rT)^{-3/2}$. Near room temperature $d\ln\epsilon_r/dT\approx-0.0046\,\mathrm{K^{-1}}$, so $d\ln\epsilon_r/d\ln T\approx-1.37$. The energy is

$$
U=-T^2\frac{d(F/T)}{dT}=-F\,\frac{d\ln|F/T|}{d\ln T}=\tfrac32(1-1.37)\,F=-0.55\,F .
$$

$F$ is negative, so $U$ is *positive*. In water the clouds cost energy and gain entropy, the entropy of the water molecules that they set free.

</details>

A detailed simulation study reached this conclusion in 2022: under common conditions the process is driven by entropy, and [at weak and moderate charge most of it comes from the water and not from released ions](https://authors.library.caltech.edu/records/vxjm8-vmf10). For strongly charged chains released ions matter too. A measured entropy did not tell us *whose* entropy it was.

## Where the theory points the wrong way

Look at the second plot of the experiment. The theory says that salt is *richer* in the droplet, since salt ions also enjoy the dense clouds. It is a clear prediction, so test it.

In 2018 a careful study with charged polypeptides found [the opposite: salt prefers the watery phase](https://experts.umn.edu/en/publications/phase-behavior-and-salt-partitioning-in-polyelectrolyte-complex-c/). The simulations in the same work blame crowding in the dense phase. Another analysis points to [the connection of the charges along the chain](https://authors.library.caltech.edu/records/s6egs-mce48). Voorn and Overbeek treat the polymer charges as if they were free. In reality neighbors on a chain always come together, and part of the cloud is built in from the start.

So a theory can be right about the phase boundary and wrong about what crosses it. For decades its fits looked good, because the total polymer content was easy to measure and the salt was not. **Always ask which prediction nobody has checked.**

## What to watch for

- **The clouds are strong here.** The Debye–Hückel term is exact only for thin solutions. In the droplet the Debye length is as short as a bond.
- **Too much salt.** At several moles per liter this free energy predicts that salt alone separates in water. That is an artifact.
- **Real polymers have chemistry.** Greasy patches, hydrogen bonds, and unequal charges change the picture. Very strong pairs form solids.

## Test your intuition

Answer each question in words before opening the reply.

**The acidity is changed so that one polymer loses half its charge. What happens to the droplet?**

<details><summary>Compare your reasoning</summary>

The clouds weaken steeply, since the gain depends on the power $3/2$ of the charge density. The droplet swells with water or dissolves. A drug capsule can use this to open in the stomach.

</details>

**Would the droplets form in a solvent with a much lower permittivity?**

<details><summary>Compare your reasoning</summary>

The electric forces would be much stronger. Ions would pair tightly, and the result would more likely be a solid than a liquid.

</details>

**Design one experiment that could separate the clouds from the released ions.**

<details><summary>Compare your reasoning</summary>

One option: change the charge spacing along the chain. Below a certain charge density chains hold no counterions, so nothing can be released, while clouds still exist. If droplets still form, released ions are not necessary. Another option is to measure the number of released ions directly.

</details>
