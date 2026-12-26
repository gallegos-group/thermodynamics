<!-- The crystal that would not warm | Follow one simple law through four models, each repaired by asking what the last one lacked. -->
A mole of copper, a mole of silver, and a mole of lead need the same heat to become one degree warmer. In 1819 [Dulong and Petit](https://en.wikipedia.org/wiki/Dulong%E2%80%93Petit_law) found this for thirteen elements. The value is close to $25\,\mathrm{J/(mol\,K)}$.

Diamond did not obey. At room temperature it takes only a quarter of that. This side trail follows the exception. It took almost a century, and it is the best example that we know of how to repair a model.

## First guess: every vibration takes its share

**Guess.** An atom in a crystal is held by its neighbors as if by springs. It can vibrate in three directions. A vibration stores energy in motion and in the spring, and each takes $\tfrac12kT$ when it is warm. That gives $3kT$ per atom.

**Predict.** The heat capacity is $3R=24.9\,\mathrm{J/(mol\,K)}$, for every crystal at every temperature.

**Look.** Choose the first model in the experiment and compare it with copper. Around room temperature the prediction is almost perfect, and it has no adjustable constant. Would you publish it?

{{experiment:which-model-of-a-crystal}}

Now use the colder data. The heat capacity of copper falls to $16$ at $100\,\mathrm K$, to $0.5$ at $20\,\mathrm K$, and to almost nothing at $1\,\mathrm K$. The model has no way to do this. Nothing in it knows what "cold" means.

**What is missing?** An energy to compare with $kT$.

## Second guess: vibrations have steps

You know from [molecules that vibrate](molecular-rotation-and-vibration.html) that a vibration of frequency $\nu$ accepts energy only in steps of $h\nu$. When $kT\ll h\nu$, almost nobody can pay for the first step. The vibration is frozen.

In 1907 Einstein applied this to crystals. Let every atom vibrate alone at one frequency, and define $\theta=h\nu/k$. Then

$$
C=3R\left(\frac{\theta}{T}\right)^2\frac{e^{\theta/T}}{(e^{\theta/T}-1)^2}.
$$

**Predict.** Stiff springs and light atoms vibrate fast. Diamond is the stiffest solid with some of the lightest atoms, so its $\theta$ must be very large. Room temperature is *cold* for a diamond. That is why it disobeyed.

**Look.** Select "Einstein in 1907". One constant, $\theta\approx1300\,\mathrm K$, describes the diamond data from $222$ to $1258\,\mathrm K$. This was one of the first signs that energy steps belong to matter and not only to light.

**Attack.** Does this prove that each atom vibrates alone at one frequency? Select the next model, waves, with the same diamond data. It fits as well, or better. With the data that Einstein had, [one could hardly tell the difference](https://quantumtinkerer.group/blog/footsteps-of-einstein/). Steps are confirmed. "Alone, at one frequency" is not.

Where would the two disagree? Think before you read on. If there is only one frequency, then every step costs the same. When it is cold enough, all vibrations freeze together, and the heat capacity falls exponentially.

## Third guess: atoms vibrate together

Go to copper, use the data down to $10\,\mathrm K$, and choose logarithmic axes. Einstein's curve drops off a cliff. The measured points come down on a gentle slope. At $20\,\mathrm K$ the crystal stores far more than the model allows.

**What is missing?** Some vibrations that are cheap even when it is cold.

Look at the picture again. Atoms do not vibrate alone. When one moves, it pushes its neighbors. A long wave, in which thousands of atoms move together, is a slow vibration with small steps. You know such waves. They are sound.

In 1912 Peter Debye counted these waves. Count them as we counted [states in a box](particle-in-a-box.html). At temperature $T$ only waves with $h\nu\lesssim kT$ are awake. The number of waves up to a frequency $\nu$ grows as $\nu^3$, because a wave can go in three directions. So the number of awake vibrations grows as $T^3$, and each stores about $k$.

**Predict.** The cold heat capacity is proportional to $T^3$. On logarithmic axes this is a straight line of slope three.

**Look.** Above $10\,\mathrm K$ the wave model comes close everywhere, still with a single constant.

<details class="scientific-extension">
<summary>Mathematics: Debye's count</summary>

Give the crystal of $N$ atoms its $3N$ vibrations, distributed as $g(\nu)\propto\nu^2$ up to a highest frequency $\nu_D=k\theta_D/h$. Then $g(\nu)=9N\nu^2/\nu_D^3$. Add up the Einstein functions:

$$
C=9R\left(\frac{T}{\theta_D}\right)^3\int_0^{\theta_D/T}\frac{x^4e^x}{(e^x-1)^2}\,dx .
$$

For $T\gg\theta_D$ the integrand is $x^2$ and $C\to3R$. For $T\ll\theta_D$ the upper limit is effectively infinite, the integral is $4\pi^4/15$, and

$$
C=\frac{12\pi^4}{5}R\left(\frac{T}{\theta_D}\right)^3 .
$$

</details>

## Fourth guess: something else is inside

Now include all of the data, down to $1\,\mathrm K$. The waves fail again. At $1\,\mathrm K$ the copper stores sixteen times as much heat as the waves can. The slope is no longer three. It approaches one.

**What is missing?** Something that is present in copper but was not in the picture of balls and springs. Copper conducts electricity. It is full of electrons that move freely.

This raises an older puzzle. If the electrons were a [gas of free particles](gas-of-particles.html), they would add $\tfrac32R$, or half as much as the vibrations. Room-temperature data show no trace of it. Why do the electrons keep silent?

Electrons refuse to share a state. They fill the states of the metal from the bottom like seats in a theater, up to energies that are hundreds of times larger than $kT$. An electron deep inside cannot accept a little energy, because the seats just above it are taken. Only those within about $kT$ of the top can move. Their share is proportional to $T$, and each accepts about $k$. So the electrons add $\gamma T$, with a small $\gamma$.

At room temperature this is less than $1\%$ of the total. But a term proportional to $T$ dies more slowly than one proportional to $T^3$. **Below about $4\,\mathrm K$ the electrons win.**

## Worked example: read two worlds from one line

**Reason.** If $C=\gamma T+AT^3$, then $C/T=\gamma+AT^2$. Plot $C/T$ against $T^2$. The intercept belongs to the electrons and the slope to the waves.

**Estimate.** From the table of [measured values](https://nvlpubs.nist.gov/nistpubs/Legacy/NSRDS/nbsnsrds18.pdf), $C=0.743\,\mathrm{mJ/(mol\,K)}$ at $1\,\mathrm K$ and $5.82\,\mathrm{mJ/(mol\,K)}$ at $4\,\mathrm K$. So $C/T$ is $0.743$ and $1.455$. It has doubled, and thus the waves catch up near $4\,\mathrm K$.

**Calculate.** The slope is

$$
A=\frac{1.455-0.743}{16-1}=0.0475\ \mathrm{mJ/(mol\,K^4)},
$$

and $\gamma=0.743-0.0475=0.695\,\mathrm{mJ/(mol\,K^2)}$. From $A=1944\,\mathrm{J/(mol\,K)}/\theta_D^3$,

$$
\theta_D=\left(\frac{1944}{4.75\times10^{-5}}\right)^{1/3}=345\,\mathrm K .
$$

**Test.** We used the points at $1$ and $4\,\mathrm K$. Predict the one at $3\,\mathrm K$: $0.695\times3+0.0475\times27=3.37\,\mathrm{mJ/(mol\,K)}$. The table says $3.37$.

A thermometer and a heater have now told us how stiff the springs are and that a sea of electrons lies inside, without anybody seeing either.

## Is it finished?

Use the best $\theta$ for all copper data above $10\,\mathrm K$. You get about $320\,\mathrm K$, and not $345\,\mathrm K$. The fit looks good, but the constant has moved. What does that mean?

A constant that depends on where you measure is a messenger. Two things are at work. The real waves are not spread exactly as $\nu^2$ up to a sharp end. And the data were taken at constant pressure, where a warm crystal also does work as it [expands](choosing-what-to-hold-fixed.html), while the model holds the volume. Einstein's model hid its error in $\theta$, and so does Debye's.

| Model | New idea | Fails at | What the failure said |
|---|---|---|---|
| $3R$ | Every vibration takes $kT$ | Cold | Energy has a scale |
| Einstein | Steps | Very cold | Some steps are small |
| Debye | Waves | Colder still, in metals | Something else is inside |
| Waves and electrons | Full seats | Fine details | Real crystals have complicated waves |

No model in this table was foolish. Each was the best that its data could demand. The progress came from people who measured where the last model was weakest.

## What to watch for

- Agreement at room temperature supported all four models. It could not choose among them.
- The factor $\theta$ sets the meaning of cold. For lead, $\theta_D$ is near $100\,\mathrm K$, and for diamond it is near $2000\,\mathrm K$. Room temperature is warm for one and cold for the other.
- The heat capacity must vanish at zero temperature. This is what allows us to [count absolute entropies](third-law-and-absolute-entropy.html).

## Test your intuition

Answer each question in words before opening the reply.

**A new insulating crystal has C proportional to T at low temperature. What do you conclude?**

<details><summary>Compare your reasoning</summary>

There are no free electrons, so the electron explanation cannot be used. Something else has small energy steps without a gap. Glasses do this, because groups of atoms can switch between two nearly equal positions. The same power law can have two causes.

</details>

**Two crystals have the same springs, but the atoms of one are four times as heavy. Which one is warm first?**

<details><summary>Compare your reasoning</summary>

The heavy one. Its frequency is half as large, so θ is halved, and it reaches 3R at a lower temperature.

</details>

**Why did the 3R model work so well for so many metals?**

<details><summary>Compare your reasoning</summary>

Their θ lies near or below room temperature. The laboratory happened to be warm for them. Measurements made only at a comfortable temperature can hide a law.

</details>

[Previous: The four laws and the limits of equilibrium predictions](thermodynamic-laws-and-kinetic-limits.html)

[Next: A spring made of disorder](rubber-bands-and-entropy.html)
