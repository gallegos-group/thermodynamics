<!-- Light as a gas | Treat heat radiation as a gas of light, weigh its pressure, and find the temperature of a planet. -->
You are glowing. So is this screen, even when it is switched off, and so is the wall behind you. Your eyes do not see this light, but a snake with infrared sensors would.

An empty oven at temperature $T$ is not empty. It is filled with light that has come to equilibrium with the walls. This light has an energy, a pressure, and an entropy. Can the methods that we made for gases describe it?

## First guess: equal shares

Light in a box is a collection of standing waves. Each one is an oscillator, like the vibration of a molecule. A warm oscillator takes $kT$. So give $kT$ to each wave.

How many waves are there? There is no shortest wavelength for light. The box holds infinitely many waves, and most of them are very short. If each takes $kT$, then an oven at room temperature contains infinite energy and shines in X-rays.

We know without any measurement that this is wrong. But for long waves the guess agrees with the data. Look at the dashed curve.

{{experiment:the-color-of-heat}}

## What is missing?

You have seen this failure before. In [the crystal that would not warm](the-crystal-that-would-not-warm.html), each vibration was given $kT$ even when it could not afford a step. The repair is the same. A wave of frequency $\nu$ accepts energy only in steps of $h\nu$, so its average energy is

$$
\frac{h\nu}{e^{h\nu/kT}-1}.
$$

Short waves have large steps. They stay dark, and the infinity disappears.

Historically this came first. Light taught us about steps, and crystals followed. On 19 October 1900 Max Planck presented a formula that fitted all data. Then he looked for a reason, and in December he found one by [counting states as Boltzmann had](https://physicsworld.com/a/max-planck-the-reluctant-revolutionary/). He called it an act of desperation.

## A law that fitted, and was wrong

Before 1900 there was already a good formula. Wilhelm Wien had proposed

$$
\text{energy per wave}=h\nu\,e^{-h\nu/kT}
$$

in modern notation. For visible light from a hot body it was excellent. The difference from Planck's formula is a single $-1$ in the denominator, which does not matter when $h\nu\gg kT$.

Then experiments in Berlin reached the far infrared, where $h\nu<kT$. There [Wien's law did not describe the spectrum](https://physicsworld.com/a/max-planck-the-reluctant-revolutionary/). Each of the two formulas, equal shares and Wien's, was right at one end. Agreement at one end had made each look like a law. Only the whole range showed that both were edges of something else.

## A gas with a changing number of particles

Think of each step as a particle, a **photon**. Then the light in an oven is a gas, with two peculiarities.

**Photons come and go.** The walls make and swallow them freely. The number is not conserved, so it adjusts until the free energy is lowest. This means that the [chemical potential](matter-crossing-a-boundary.html) of the photons is zero. Heating the oven does not only speed up the gas. It adds more particles.

**All photons have the same speed.** A hot photon is not faster. It is bluer.

Now estimate. Waves with $h\nu\lesssim kT$ are awake. Their number per volume grows as $T^3$, as for the sound waves in a crystal, and each carries about $kT$. So the energy per volume must grow as $T^4$. Double the temperature, and the oven holds sixteen times as much light.

Counting carefully gives

$$
\frac UV=aT^4,\qquad a=7.57\times10^{-16}\,\mathrm{J/(m^3\,K^4)},
$$

and a hot black surface sends out the power $\sigma T^4$ per area, with $\sigma=ac/4=5.67\times10^{-8}\,\mathrm{W/(m^2\,K^4)}$.

<details class="scientific-extension">
<summary>Mathematics: energy, pressure, and entropy of light</summary>

The number of waves per volume between $\nu$ and $\nu+d\nu$, with two directions of polarization, is $8\pi\nu^2d\nu/c^3$. Thus

$$
\frac UV=\int_0^\infty\frac{8\pi\nu^2}{c^3}\frac{h\nu}{e^{h\nu/kT}-1}d\nu=\frac{8\pi(kT)^4}{(hc)^3}\int_0^\infty\frac{x^3dx}{e^x-1},
$$

and the integral is $\pi^4/15$. So $a=8\pi^5k^4/(15h^3c^3)$.

Pressure: when a box shrinks, every wavelength shrinks in proportion to $V^{1/3}$, so $h\nu\propto V^{-1/3}$. With fixed numbers of photons the energy goes as $V^{-1/3}$, and $P=-\partial U/\partial V=U/(3V)$. For the atoms of an ideal gas the levels go as $V^{-2/3}$, which gives $P=2U/(3V)$.

Entropy: from $U=aVT^4$ and $dS=dU/T$ at fixed volume, $S=\tfrac43aVT^3$. Then $G=U-TS+PV=0$, which confirms that the chemical potential is zero.

</details>

## Worked example: your own light

**Reason.** Your skin radiates at about $306\,\mathrm K$. The walls at $293\,\mathrm K$ radiate back. You lose the difference.

**Estimate.** The food that you eat in a day, about $8\,\mathrm{MJ}$, is $100\,\mathrm W$. The net loss should not be much larger, or you would freeze.

**Calculate.** Skin is almost black in the infrared. For $1.8\,\mathrm{m^2}$,

$$
\sigma(306^4-293^4)\times1.8=79\times1.8\approx140\,\mathrm W .
$$

**Test.** This is somewhat more than your food provides. Without clothes you would indeed feel cold at $20\,^\circ\mathrm C$. Clothes make the outer surface cooler, and the loss falls. You can also see why a room with cold walls feels cold when the air is warm.

## The temperature of a planet

The Earth floats in a vacuum. It gains energy from sunlight and loses energy through its own light. Predict its temperature. The Sun sends $1361\,\mathrm{W/m^2}$, of which $29\%$ is reflected. A disk catches the light, and a sphere with four times that area sends it out:

$$
\sigma T^4=\frac{1361\times0.71}{4}=241\,\mathrm{W/m^2},\qquad T=255\,\mathrm K .
$$

That is $-18\,^\circ\mathrm C$. The real average is about $288\,\mathrm K$. The model has no adjustable constant, and it is $33$ degrees too cold.

**What is missing?** The air. It lets sunlight through, but water vapor and carbon dioxide catch much of the infrared light and send half of it back down.

{{experiment:a-planet-in-balance}}

Set the share of caught radiation to about $0.78$, and the model gives $288\,\mathrm K$. Now be careful. You turned one knob to match one number. That is not yet a test of anything.

So test it on Venus. Even if the air catches everything, one layer can raise the temperature only by the factor $2^{1/4}=1.19$, to $270\,\mathrm K$. The surface of Venus is at [$737\,\mathrm K$](https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html). The idea is not wrong, but one layer is not enough. A thick atmosphere acts as many layers, one above another, and each must be warmer than the one above. The workbook [Too good to be true](../workbooks/too-good-to-be-true.html) lets you repair the model.

## Why sunlight is precious

The Earth sends back as much energy as it receives. So what do we live on?

Look at the photons. Sunlight carries energy in portions of about $k\times5772\,\mathrm K$, and the Earth returns it in portions of about $k\times255\,\mathrm K$. For each photon that arrives, about twenty leave. [Twenty times as many photons means about twenty times as much entropy.](https://www.discovermagazine.com/the-sciences/evolution-and-the-second-law) The Earth lives between a hot source and a cold sky, like an [engine](engines-refrigeration-and-property-diagrams.html). Weather, forests, and you are what this engine does.

## The oldest light

The whole sky glows faintly, in every direction. Its spectrum follows Planck's curve for [$2.725\,\mathrm K$](https://lambda.gsfc.nasa.gov/product/cobe/firas_monopole_spect.html) with remarkable precision. The young universe was a hot oven. As it expanded, the wavelengths grew with it, just as they shrink in the Mathematics box when a box is squeezed. The light cooled, and its shape remained.

## What to watch for

- "Black" means that a surface absorbs all light that falls on it. Shiny metal does not, and it also radiates poorly. That is why a thermos bottle is silvered.
- Light passes through light. The photons do not collide with each other, so they reach equilibrium only through the walls.
- At room temperature the pressure of light is about $2\times10^{-6}\,\mathrm{Pa}$. In the center of a massive star it helps to hold the star up.

## Test your intuition

Answer each question in words before opening the reply.

**A lamp filament is heated from 2800 K to 5600 K. What happens to its power and color?**

<details><summary>Compare your reasoning</summary>

The power becomes sixteen times as large. The peak moves from the infrared, near 1 µm, to about 0.5 µm in the visible. No filament survives this, since every metal melts first.

</details>

**Why does a photon gas not condense when it is compressed at constant temperature?**

<details><summary>Compare your reasoning</summary>

The extra photons are absorbed by the walls. The pressure depends on temperature only, as it does for a liquid with its vapor.

</details>

**A clear night is colder than a cloudy one. Give two explanations and a way to decide.**

<details><summary>Compare your reasoning</summary>

Clouds may return the infrared light of the ground, or cloudy nights may bring warm air from elsewhere. Point an infrared thermometer at the sky. If the first is right, a cloudy sky looks tens of degrees warmer than a clear one, also when there is no wind.

</details>

[Previous: A demon and the price of forgetting](the-demon-and-the-price-of-forgetting.html)
