<!-- When molecules feel each other | Deduce the shape of molecular forces from familiar facts, estimate their size, and see how they enter the partition function. -->
## What must be wrong with the ideal gas?

Take the ideal gas seriously and follow it to its limits. Its molecules ignore each other, so nothing stops you from squeezing it into a thimble. Nothing makes it condense when you cool it. A world of ideal gases would have no water, no gasoline, and no solids.

We know the real world better than that. Before writing any formula, use what you already know to work out what molecules must do to each other.

| Familiar fact | What it says about molecules |
|---|---|
| Gases condense into liquids when cooled | Molecules attract each other |
| Liquids are very hard to compress | Molecules repel strongly when pushed together |
| Dilute gases of every kind obey $PV=Nk_BT$ | The forces vanish when molecules are far apart |

The energy of two molecules must therefore be large and positive at short distance, negative at some intermediate distance, and zero far away. Three everyday observations have given us the shape of a molecular force law.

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

The attractive part has a physical origin. The electrons of an atom are always shifting, so at any instant the atom is slightly lopsided. That lopsidedness induces a matching one in its neighbor, and the two attract. The effect falls as $1/r^6$. The repulsion is steep because electron clouds resist overlap. The power $12$ is a convenient choice and has no deeper meaning.

The energy is zero at $r=\sigma$ and lowest at $r=2^{1/6}\sigma\approx1.12\sigma$, where it equals $-\varepsilon$.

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

How do these forces enter the thermodynamics? Write the energy as kinetic plus potential, $E=K+U(\mathbf r_1,\ldots,\mathbf r_N)$. The Boltzmann factor splits into a product, and the kinetic part is the one we already know. It gives $\Lambda^{-3N}$ exactly as before. Each atom had a factor $V$ for its position, and that factor changes:

$$
Z=\frac{1}{N!\,\Lambda^{3N}}\int e^{-U/(k_BT)}\,d\mathbf r_1\cdots d\mathbf r_N .
$$

Compare it with the ideal gas, for which the integral equals $V^N$:

$$
\boxed{\frac{Z}{Z_{\rm ideal}}=\left\langle e^{-U/(k_BT)}\right\rangle_{\rm random}}.
$$

Read the right side as a game. Throw $N$ molecules into the box at random and give the arrangement a score. Any overlap scores zero. A molecule resting in a neighbor's well raises the score above one. Average the scores over all throws. The whole theory of real gases and liquids is contained in that average.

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

[Previous: Matter crossing a boundary](matter-crossing-a-boundary.html)

[Continue: Pairs of molecules and the first correction](pairs-and-the-virial-expansion.html)
