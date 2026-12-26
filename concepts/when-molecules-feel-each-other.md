<!-- When molecules feel each other | Deduce the shape of molecular forces from familiar facts, estimate their size, and see how they enter the partition function. -->
**Play first.** Two argon atoms drift about in a warm box. At what distance from each other will you find them most often: touching, a little apart, or anywhere at all? Make a guess, then [heat and cool the pair](../lab/real-fluids.html#two-molecules-at-a-distance). Which part of the curve does heat erase, and which part survives?

## In plain words

Watch people in a large square. When they are few, nobody cares about anybody. When two friends come near each other, they stop for a moment and talk. And no matter how good friends they are, two people cannot stand on the same spot.

Molecules behave like this. **Far away, they ignore each other. Close by, they linger. Too close, they push.**

How strong is the friendship? For two argon atoms it is worth about 120 K, in the units of temperature that we have used all along. Compare it with the restlessness of the atoms.

- At room temperature, 298 K, the best distance is favored by a factor of $e^{120/298}=1.5$. The friends nod and walk on.
- At 87 K, the factor is $e^{120/87}=4$. And each atom can have a dozen such friends at once. Now it is worth staying. Argon becomes a liquid at this temperature.

You have just explained why argon condenses, and roughly where. The rest of the article finds the numbers and puts them into the partition function.

## What must be wrong with the ideal gas?

Take the ideal gas seriously and follow it to its limits. Its molecules ignore each other, so nothing stops you from squeezing it into a thimble. Nothing makes it condense when you cool it. A world of ideal gases would have no water, no gasoline, and no solids.

We know the real world better than that. Before writing any formula, use what you already know to work out what molecules must do to each other.

| Familiar fact | What it says about molecules |
|---|---|
| Gases condense into liquids when cooled | Molecules attract each other |
| Liquids are very hard to compress | Molecules repel strongly when pushed together |
| Dilute gases of every kind obey $PV=Nk_BT$ | The forces vanish when molecules are far apart |

The energy of two molecules must therefore be large and positive at short distance, negative at some intermediate distance, and zero far away. Three everyday observations have given us the shape of a molecular force law.

The force is the slope of this energy curve, $-du/dr$. Think of a marble rolling on the curve. On the steep inner wall it is pushed outward. On the outer side of the well it rolls inward. At the bottom it feels no force. That separation is where two molecules at rest would sit.

## Two numbers set the scale

A curve with that shape needs two numbers. The diameter $\sigma$ says where molecules begin to collide. The well depth $\varepsilon$ says how strongly they attract. We can estimate both for argon from its liquid.

**Size.** Molecules in a liquid nearly touch. One mole of liquid argon at its boiling point fills $28.6\,\mathrm{cm^3}$, or $0.0475\,\mathrm{nm^3}$ per atom. The cube root suggests a diameter near $0.36\,\mathrm{nm}$.

**Strength.** Boiling pulls each atom away from its neighbors. The energy needed for argon is about $5.7\,\mathrm{kJ/mol}$, after removing the work of pushing back the atmosphere. A packed atom has about twelve neighbors, and each pair is shared by two atoms, so this is the cost of breaking six pairs per atom. One pair is worth about $0.95\,\mathrm{kJ/mol}$, which gives $\varepsilon/k_B\approx115\,\mathrm K$.

This number explains something else. Argon boils at $87\,\mathrm K$. A liquid can survive only when thermal energy is not much larger than the attraction between neighbors, so the boiling temperature and $\varepsilon/k_B$ must be of similar size.

## A formula for the pair energy

A common model with the right shape is the Lennard-Jones potential,

$$
\boxed{u(r)=4\varepsilon\left[\left(\frac{\sigma}{r}\right)^{12}-\left(\frac{\sigma}{r}\right)^{6}\right]}.
$$

The attractive part has a physical origin. The electrons of an atom are always shifting, so at any instant the atom is slightly lopsided. That lopsidedness induces a matching one in its neighbor, and the two attract. The effect falls as $1/r^6$. The power can be understood in two steps. The field of a lopsided charge falls as $1/r^3$. The response it induces in the neighbor is proportional to that field, and the response then sits in the same field. The energy contains the field twice, which gives $1/r^3\times1/r^3$.

The repulsion is steep because electron clouds resist overlap. The power $12$ is a convenient choice and has no deeper meaning.

The energy is zero at $r=\sigma$ and lowest at $r=2^{1/6}\sigma\approx1.12\sigma$, where it equals $-\varepsilon$.

### Who does a molecule feel?

An attraction that reaches to infinity might seem to connect a molecule with the whole container. Count the neighbors to see whether it does. The [number of molecules in a shell](mathematics-for-many-particles.html#how-much-space-lies-at-distance-r) grows as $r^2$, while the attraction of each falls as $1/r^6$. The shell at distance $r$ contributes as $1/r^4$. For molecules spread evenly outside the core, only about $6$ percent of the total attraction comes from beyond three diameters.

A molecule feels its close neighbors and almost nobody else. This is why the energy of a large sample is proportional to its amount and does not depend on the shape of the container. Gravity falls so slowly that this argument fails for stars.

### A weak force that holds up a lizard

A single pair of molecules attracts weakly, but there can be very many pairs. A gecko's toe pads carry about $14{,}000$ fine hairs per square millimeter. Each hair ends in hundreds of tips, and these come close enough to a wall for ordinary molecular attraction to act. [Experiments published in 2002](https://pmc.ncbi.nlm.nih.gov/articles/PMC129431) tested the alternative that a film of water provides the grip and rejected it. The gecko climbs by the same attraction that condenses argon.

## Two comparisons decide everything

Whether molecules notice each other depends on two ratios.

1. **How close are the neighbors?** Compare the mean spacing with $\sigma$. For argon at $298\,\mathrm K$ and $1\,\mathrm{bar}$ the spacing is $3.5\,\mathrm{nm}$, ten diameters. At $100\,\mathrm{bar}$ it is $0.73\,\mathrm{nm}$, only two diameters.
2. **How sticky are they?** Compare $k_BT$ with $\varepsilon$. At $298\,\mathrm K$ the ratio $k_BT/\varepsilon$ is about $2.5$, so an encounter does not end in capture. At $87\,\mathrm K$ it is about $0.7$.

The Boltzmann factor turns the pair energy into behavior. If one molecule sits at the origin, a second one is found at distance $r$ with a chance proportional to

$$
e^{-u(r)/(k_BT)}
$$

compared with random placement. Inside the core this is zero. In the well it exceeds one. Molecules therefore avoid overlapping and linger near one another. At $298\,\mathrm K$ an argon atom is about $1.5$ times more likely than chance to be found at the best distance. At $87\,\mathrm K$ the factor is about $4$.

{{experiment:two-molecules-at-a-distance}}

## Scoring random arrangements

How do these forces enter the thermodynamics? Write the energy as kinetic plus potential, $E=K+U(\mathbf r_1,\ldots,\mathbf r_N)$. The Boltzmann factor of a sum is a product, $e^{-K/(k_BT)}e^{-U/(k_BT)}$. The first factor contains only momenta and the second only positions, so the two can be added up separately. The kinetic part is the one we already know. It gives $\Lambda^{-3N}$ exactly as before. Each atom had a factor $V$ for its position, and that factor changes:

$$
Z=\frac{1}{N!\,\Lambda^{3N}}\int e^{-U/(k_BT)}\,d\mathbf r_1\cdots d\mathbf r_N .
$$

Compare it with the ideal gas, for which the integral equals $V^N$:

$$
\boxed{\frac{Z}{Z_{\rm ideal}}=\left\langle e^{-U/(k_BT)}\right\rangle_{\rm random}}.
$$

Read the right side as a game. Throw $N$ molecules into the box at random and give the arrangement a score. Any overlap scores zero. A molecule resting in a neighbor's well raises the score above one. Average the scores over all throws.

Try the smallest case. Two hard spheres are thrown into a box whose volume is $100$ times the region one sphere denies the other. One throw in a hundred overlaps and scores zero, and the rest score one. The average is $0.99$. Now add an attraction that gives a score of $1.5$ in a neighboring region five times as large as the core region. The average becomes $1+0.05\times0.5-0.01=1.015$. Attraction has won, although each pair in the well gains only a little.

The whole theory of real gases and liquids is contained in that average.

Pressure is $k_BT\,\partial\ln Z/\partial V$, so it depends on how the score changes with volume.

- **Crowding raises the pressure.** With more room, fewer throws overlap and the score improves. The fluid gains by expanding.
- **Attraction lowers the pressure.** With more room, fewer molecules find a neighbor and the score drops. The fluid gains by staying together.

Every equation of state in this part is a way to estimate that average.

### What does not change

The kinetic part of $Z$ is the same with or without forces. At a given temperature molecules have the same distribution of speeds in a gas, a liquid, or a solid, as long as classical mechanics applies. Forces change where molecules are. Temperature alone sets how fast they move.

## Measuring the departure

Engineers describe the departure from ideal behavior by the compressibility factor

$$
\mathcal Z=\frac{PV}{Nk_BT}=\frac{Pv}{RT},
$$

where $v$ is the molar volume. Many books write it as $Z$. The script letter avoids confusion with the partition function. When $\mathcal Z<1$ attraction dominates, and the fluid takes less space than an ideal gas at the same temperature and pressure. When $\mathcal Z>1$ crowding dominates.

## What the model leaves out

- **Shape and charge.** Water, carbon dioxide, and other molecules attract differently in different directions. One spherical curve cannot describe hydrogen bonds.
- **Groups of three.** The presence of a third molecule slightly changes how two others attract. We add energies pair by pair.
- **Quantum effects.** Hydrogen and helium are light enough that their positions are noticeably blurred at low temperature.

The average score is easy to state and hard to calculate for $10^{23}$ molecules. The way in is to start with a gas so dilute that only two molecules ever meet at once.

## Right for the wrong reason?

**You see:** a gas has a lower pressure than the ideal gas.

**Your explanation:** all molecules attract each other a little.

**A rival:** some molecules stick together in pairs. There are fewer particles, and each still behaves ideally.

**What would decide?** This is a hard one. The rival's story gives the right sign too, and even the right first correction. At low density you cannot separate "attract each other" from "form a few pairs". For argon the two are nearly two names for one thing. For acetic acid they are not, since its pairs are held by strong bonds. Look at the temperature. Pairs with a strong bond disappear over a narrow range, in the way that a [reaction](when-molecules-react.html) does.

## Test your intuition

Answer each question in words before opening the reply.

**Argon gas and argon liquid sit in contact at the same temperature. In which one do the atoms move faster on average?**

<details><summary>Compare your reasoning</summary>

Neither. Temperature alone fixes the distribution of speeds. Atoms in the liquid have lower potential energy because they are close to their neighbors. Their kinetic energy is the same.

</details>

**Helium boils near $4\,\mathrm K$ and argon near $87\,\mathrm K$. What does this say about their wells? Which one should behave more like an ideal gas at room temperature?**

<details><summary>Compare your reasoning</summary>

Helium's well must be roughly twenty times shallower. Room temperature is then enormous compared with its attraction, so helium molecules hardly linger at all. What remains is the small effect of crowding.

</details>

**You double the volume of a dilute gas at constant temperature. What happens to the fraction of time a molecule spends near a neighbor?**

<details><summary>Compare your reasoning</summary>

It falls by about half. The chance of finding a neighbor in the nearby region is proportional to density. This is why every gas approaches ideal behavior at low pressure.

</details>
