<!-- Pairs of molecules and the first correction | Predict whether a gas pushes harder or softer than ideal by letting crowding compete with lingering in one pair of molecules. -->
**Play first.** Molecules take up room, and they also linger near each other. One effect makes a gas push harder, the other softer. Bet on the winner for argon at room temperature. Then [move the temperature](../lab/real-fluids.html#crowding-against-lingering) and find the point where neither wins.

## In plain words

In a dilute gas, meetings are rare, and a meeting of three is rarer still. So look at two molecules only. Each pair has a small account with two entries.

- **A loss of room.** The other molecule occupies a place where I cannot be.
- **A gain of company.** Around it there is a zone where I like to be a little more than elsewhere.

For argon at 300 K, the loss is worth $43\ \mathrm{cm^3}$ per mole, and the gain is worth $58\ \mathrm{cm^3}$ per mole. The balance is $15\ \mathrm{cm^3}$ in favor of company. The gas behaves as if each mole had $15\ \mathrm{cm^3}$ *more* room than you gave it, and so it pushes a little less.

Is that much? At 1 bar a mole of gas has about $25{,}000\ \mathrm{cm^3}$, and $15$ is nothing. At 10 bar it has $2{,}500$, and the effect is 0.6%. This is how small the first step from ideal to real is, and you can estimate it on the back of an envelope.

**Heat the gas, and company loses its value. The room is lost at any temperature.** So a hot gas always pushes harder than ideal in the end.

## Harder or softer than ideal?

Fill a tank with argon at room temperature and raise the pressure a little. Will the gas push on the walls slightly harder than an ideal gas or slightly softer? Try to decide before reading on.

There are two arguments, and both are correct.

- Molecules take up space. Each one denies some room to the others, so the gas is more crowded than it looks and pushes harder.
- Molecules linger near each other. A lingering pair moves together for a moment and acts a little like one particle instead of two. Pressure counts independent movers, so the gas pushes softer.

At high temperature molecules fly past each other too quickly to linger, and crowding must win. At low temperature lingering must win. Somewhere between, the two effects cancel and the gas looks ideal even though its molecules interact. We have predicted the whole story without a calculation. Now we find where the balance lies.

## One pair at a time

In the [previous article](when-molecules-feel-each-other.html) the partition function of a fluid was the ideal one times an average score, $\langle e^{-U/(k_BT)}\rangle$, over random arrangements. In a dilute gas, a molecule almost never has two neighbors at once. Score the pairs separately.

Place molecule 1 anywhere and drop molecule 2 at random in the volume $V$. The average score of the pair is

$$
\frac1V\int e^{-u(r)/(k_BT)}\,d^3r=1+\frac1V\int\left[e^{-u(r)/(k_BT)}-1\right]d^3r .
$$

The bracket is the excess chance of finding molecule 2 at distance $r$, compared with random placement. It is $-1$ inside the core, where the second molecule can never be. It is positive in the well, where molecules linger. It vanishes far away. Define a volume that adds up these gains and losses,

$$
\boxed{B_2(T)=-\frac12\int_0^\infty\left[e^{-u(r)/(k_BT)}-1\right]4\pi r^2\,dr}.
$$

The factor $4\pi r^2\,dr$ is the volume of a [thin shell](mathematics-for-many-particles.html#how-much-space-lies-at-distance-r) at distance $r$. The factor of one half shares each pair between its two members.

There are about $N^2/2$ pairs. In a dilute gas they score independently, like separate coins, so their scores multiply and their logarithms add. Each pair contributes a factor $1-2B_2/V$, which differs from one by an unnoticeable amount because $V$ is enormous. For such a small number $\ln(1+x)\approx x$, and

$$
\ln\frac{Z}{Z_{\rm ideal}}\approx\frac{N^2}{2}\cdot\left(-\frac{2B_2}{V}\right)=-\frac{N^2B_2}{V}.
$$

One pair does almost nothing. Its effect is of order $1/V$. The number of pairs is so large that together they shift the pressure.

Differentiate with respect to volume. The ideal part of $\ln Z$ contributes $N/V$ and the new part contributes $+N^2B_2/V^2$. Multiply by $k_BT$:

$$
P=\frac{Nk_BT}{V}\left(1+\frac{N}{V}B_2\right).
$$

Per mole, with $B=N_AB_2$ and molar volume $v$,

$$
\boxed{\mathcal Z=\frac{Pv}{RT}=1+\frac{B(T)}{v}+\cdots}.
$$

This is the start of the virial expansion, and $B$ is the second virial coefficient. The next term, $C/v^2$, comes from three molecules meeting at once.

### Read B as a volume

$B$ has units of volume per mole, and its sign tells you who won. Positive $B$ is the net room that molecules deny each other. Negative $B$ means that lingering has more than repaid that loss.

For hard spheres with no attraction, two centers cannot come closer than $\sigma$. Each pair excludes a sphere of radius $\sigma$, which is eight molecular volumes. The two partners share the loss, so

$$
B_2=\frac{2\pi}{3}\sigma^3=4\times(\text{volume of one molecule}).
$$

It does not depend on temperature. Hard spheres have no energy scale for $k_BT$ to be compared with.

### See the two sides of the balance

Split the integral where the energy changes sign, at $r=\sigma$. For argon at $300\,\mathrm K$ the inside contributes $+43\,\mathrm{cm^3/mol}$ and the outside contributes $-58\,\mathrm{cm^3/mol}$. The sum is only $-15$. A small correction can hide two large effects that nearly cancel.

The outside is also less extreme than it looks. At $300\,\mathrm K$ a neighbor is at most $1.5$ times more likely than chance. The core denies its region completely. Lingering can still win because the shells around the core contain more volume than the core does. This is geometry at work, not strong attraction.

## Predict argon from two numbers

Now use the Lennard-Jones energy with $\sigma=0.34\,\mathrm{nm}$ and $\varepsilon/k_B=120\,\mathrm K$. These are close to the values we estimated from liquid argon, $0.36\,\mathrm{nm}$ and $115\,\mathrm K$, and are tuned slightly to the gas.

{{experiment:crowding-against-lingering}}

| Temperature (K) | Pair model $B$ (cm³/mol) | Reference $B$ (cm³/mol) |
|---:|---:|---:|
| $150$ | $-84.5$ | $-86.3$ |
| $200$ | $-47.8$ | $-48.0$ |
| $300$ | $-15.5$ | $-15.2$ |
| $400$ | $-1.0$ | $-0.8$ |
| $600$ | $12.1$ | $11.9$ |

The reference values come from an [equation of state](https://srd.nist.gov/jpcrdreprint/1.556037.pdf) fitted to precise measurements. Two molecular constants reproduce the whole curve, including its change of sign. At room temperature lingering wins by a small margin, so argon pushes slightly softer than an ideal gas.

The temperature where $B=0$ is the Boyle temperature. In the pair model it is $3.4\,\varepsilon/k_B$, which gives $410\,\mathrm K$ for argon. The number $3.4$ belongs to the shape of the curve. Any gas with the same shape of pair energy changes sign at the same multiple of its own $\varepsilon/k_B$. That is why methane, with a deeper well, stays softer than ideal until about $510\,\mathrm K$, while nitrogen crosses near $325\,\mathrm K$.

### Warm gases reveal two separate constants

At high temperature the exponential in the well can be [replaced by its tangent line](mathematics-for-many-particles.html#what-happens-when-something-is-small), $e^{-u/(k_BT)}-1\approx-u/(k_BT)$, since $|u|\ll k_BT$ there. The core contributes a constant and the well contributes a term proportional to $1/T$:

$$
B(T)\approx b-\frac{a}{RT}.
$$

Here $b$ measures the room denied by the cores. The constant $a$ adds up the attraction over all distances,

$$
a=-\frac{N_A^2}{2}\int_\sigma^\infty u(r)\,4\pi r^2\,dr .
$$

Keep these two constants in mind. They will build the first equation of state for a dense fluid.

## Worked example: is carbon dioxide ideal at 10 bar?

At $298.15\,\mathrm K$ carbon dioxide has $B=-123\,\mathrm{cm^3/mol}$.

1. **Reason.** Carbon dioxide can be liquefied at room temperature by pressure alone. Its attraction must be strong compared with $k_BT$, so $\mathcal Z<1$.
2. **Estimate.** To first order replace $1/v$ with $P/(RT)$, so $\mathcal Z\approx1+BP/(RT)$. The ideal molar volume at $10\,\mathrm{bar}$ is $2479\,\mathrm{cm^3/mol}$, about twenty times $|B|$. The correction is about one part in twenty.
3. **Calculate.** $\mathcal Z=1-123/2479=0.950$. The [reference equation](https://srd.nist.gov/jpcrdreprint/1.555991.pdf) gives $0.949$.

The gas holds five percent more moles per tank than the ideal-gas law says. Whether five percent matters depends on the purpose. It is negligible for sizing a pipe and unacceptable for selling gas.

## What a virial coefficient can teach

The argument also runs backward. We cannot watch two argon atoms collide in a tank, but we can measure pressure, volume, and temperature with great care. The curve $B(T)$ carries information about the pair energy. Its high-temperature end reflects the size of the core. The steepness of its low-temperature end reflects the depth of the well. For many years measurements like these were one of the main ways to learn about molecular forces. Today the pair energy can often be calculated from quantum mechanics, and gas measurements test the result.

The curve does not determine everything. A narrow deep well and a wide shallow one can give similar values of $B$ over a limited range, because $B$ adds up the whole neighborhood in one number. Agreement with data supports a model of forces. It does not prove that the model is the only one.

## Where pairs are not enough

The expansion assumes that $|B|/v$ is small. For carbon dioxide at $10\,\mathrm{bar}$ that is five percent. In a liquid a molecule touches about twelve neighbors at once, and adding three-body and four-body terms one at a time gets nowhere. A dense fluid needs a different idea. Instead of following a few neighbors exactly, we will treat many neighbors on average.

## Right for the wrong reason?

**You see:** at one pressure and temperature $\mathcal Z=1.000$.

**Your explanation:** the gas is ideal.

**A rival:** crowding and attraction have canceled.

**What would decide?** One number cannot tell. Change the pressure a little. An ideal gas stays at $\mathcal Z=1$. If $B=0$ but $C\neq0$, then $\mathcal Z$ bends away as the square of the density. Then change the temperature, and the balance is lost at once.

## Test your intuition

Answer each question in words before opening the reply.

**A gas is at its Boyle temperature. Do its molecules attract and repel each other?**

<details><summary>Compare your reasoning</summary>

Yes. The two effects cancel in the pressure at moderate density, and only there. The cancellation is lost for other properties, and at high density crowding always wins.

</details>

**Hydrogen has a very shallow well. At room temperature, is a cylinder of hydrogen going to hold more or fewer moles than the ideal-gas law predicts?**

<details><summary>Compare your reasoning</summary>

Fewer. Room temperature is far above the Boyle temperature of hydrogen, so crowding wins and $B>0$. Reaching a given pressure takes fewer molecules.

</details>

**Two gases have molecules of the same size, and gas X has a deeper well than gas Y. Which one has the more negative $B$ at the same temperature?**

<details><summary>Compare your reasoning</summary>

Gas X. Its molecules linger more. The core contribution is similar for both, so the difference comes from the well.

</details>
