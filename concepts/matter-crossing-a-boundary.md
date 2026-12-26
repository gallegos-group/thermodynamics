<!-- Matter crossing a boundary | Open a door between two boxes, find what atoms equalize, and derive the chemical potential and the grand canonical ensemble. -->
**Play first.** In the [experiment with two boxes](../lab/matter-exchange.html#atoms-choosing-between-two-boxes), open the door and let the atoms choose. Then make one box expensive. Can you empty it completely?

## In plain words

Two equal rooms are connected by an open door, and 90 guests wander about without any plan. After a while you find about 45 in each room. Nobody has pushed them.

Now one room charges an entrance fee. Not everyone wants to pay every time. Suppose the fee is so high that a guest is half as willing to be there. You will find 60 guests in the free room and 30 in the other. **The crowds are unequal, and still nobody is moving on balance.** The free room is cheap but crowded. The other is expensive but has space. For a guest, both are equally good.

So what has become equal? Not the number of guests, and not how closely they stand. It is the sum of two things: *how crowded is it?* and *what does it cost?* This sum is the **chemical potential**. The name sounds like chemistry, but you have just used it to understand a party.

This is also why the air on a mountain stays thin. A molecule pays to be up there, with the energy of lifting its weight. The space at the top is the compensation.

## Where will the atoms go?

Every system so far held a fixed number of atoms. Part I began its study of temperature by letting energy cross a boundary. We found that energy moves until one quantity, the temperature, is equal on both sides. Now open a small door and let the atoms themselves cross. What becomes equal this time?

Pressure is a tempting answer, and so is density. Both are correct for a uniform gas and wrong in general. Air at the top of a mountain is thinner than air at sea level, yet nothing forces it to flow uphill. We will find the right answer in three steps. First we let atoms choose freely between two boxes. Then we make one box cost more energy. Finally we connect a small system to a large reservoir, as Part I did for energy.

## Two boxes and a coin

Connect box A of volume $V_A$ to box B of volume $V_B$. The gas is dilute, the temperature is uniform, and $N$ atoms are free to pass through the door.

Follow one atom. It has $V_A/\Lambda^3$ states in A and $V_B/\Lambda^3$ states in B, all equally favorable. It is therefore in A with probability

$$
p=\frac{V_A}{V_A+V_B}.
$$

The atoms are independent, so each one is a biased coin. The number $N_A$ found in A follows the [binomial distribution](counting-and-fluctuations.html) that opened Part I, with mean $Np$ and variance $Np(1-p)$.

Nothing pushes the atoms toward equal density. They wander, and nearly all arrangements have nearly equal density. With ten atoms large imbalances are common. With $10^{20}$ they are never seen.

## Add an energy cost

Now suppose an atom has an extra potential energy $u$ everywhere in box B. The box might sit higher in a gravitational field, or its walls might attract atoms and make $u$ negative. What should happen if $u$ is positive?

Two tendencies compete. Box B still offers places to be, which favors spreading out. Each visit to B costs energy that must be borrowed from the thermal reservoir, which favors staying in A. If $u\ll k_BT$ the cost hardly matters. If $u\gg k_BT$ box B should be nearly empty.

The Boltzmann factor makes this quantitative. Every state in B carries the extra weight $e^{-u/(k_BT)}$, so

$$
\boxed{\frac{N_B/V_B}{N_A/V_A}=e^{-u/(k_BT)}}.
$$

Here $N_A$ and $N_B$ are averages. The densities are unequal and so are the pressures. Still, no net flow occurs. For $V_A=V_B$ each atom is exactly the two-state unit of Part I with gap $u$, and the two "levels" are the two boxes.

{{experiment:atoms-choosing-between-two-boxes}}

### Worked example: from the atmosphere to a microscope slide

Lifting a molecule of mass $m$ by a height $z$ costs $u=mgz$. Treat the air as a stack of thin connected boxes, all at one temperature. The density then falls as $e^{-mgz/(k_BT)}$, and the characteristic height is $k_BT/(mg)$.

1. **Estimate for nitrogen.** At $298\,\mathrm K$ the height is $RT/(Mg)=(8.314)(298.15)/[(0.02801)(9.807)]=9.0\,\mathrm{km}$. The air thins out over kilometers. The density difference across a room is negligible.
2. **Estimate for a visible grain.** A resin sphere of radius $0.212\,\mathrm{\mu m}$, denser than water by $207\,\mathrm{kg/m^3}$, has an effective mass in water of $8.2\times10^{-18}\,\mathrm{kg}$. That is $1.8\times10^8$ nitrogen molecules. Its characteristic height should be shorter by the same factor, which gives $50\,\mathrm{\mu m}$.

The second estimate says that suspended grains should form an atmosphere small enough to fit under a microscope. Jean Perrin looked for it. At four levels spaced $30\,\mathrm{\mu m}$ apart he [counted relative concentrations](https://web.lemoyne.edu/GIUNTA/perrin.html) of $100$, $47$, $22.6$, and $12$. Each step multiplies the concentration by about one half, as an exponential requires.

Our estimate predicts a factor of $e^{-30/50}=0.55$ for each step. The observed falloff is somewhat steeper. Read in reverse, Perrin's counts give $k_B\approx1.2\times10^{-23}\,\mathrm{J/K}$, about $15$ percent below the modern value. Counting grains by eye had measured the constant that links temperature to molecular energy.

### The same answer from forces

A second route needs no probabilities. Take a thin layer of gas of thickness $dz$ and unit area. The pressure below must exceed the pressure above by enough to hold up the layer:

$$
dP=-\rho mg\,dz,\qquad P=\rho k_BT .
$$

Here $\rho$ is the number of molecules per volume. At constant temperature $k_BT\,d\rho=-\rho mg\,dz$, so $d\ln\rho=-mg\,dz/(k_BT)$. The relative loss is the same in every layer, and the density is an exponential. An argument about the weight of a gas and an argument about the choices of one molecule give the same formula. Molecules do not know about the layer above them. The balance of forces is what their separate choices look like from outside.

## The quantity that becomes equal

We need a rule that works for any two systems, including those with interactions. At fixed temperature and volumes the total [Helmholtz free energy](helmholtz-variational-equilibrium.html) $F_A+F_B$ is a minimum at equilibrium. Move $dN$ atoms from A to B:

$$
dF=\left[\left(\frac{\partial F_B}{\partial N_B}\right)_{T,V_B}-\left(\frac{\partial F_A}{\partial N_A}\right)_{T,V_A}\right]dN=(\mu_B-\mu_A)\,dN.
$$

If $\mu_A>\mu_B$, moving atoms from A to B lowers the free energy, and the transfer is spontaneous. It stops when

$$
\boxed{\mu_A=\mu_B}.
$$

The [chemical potential](gas-of-particles.html#chemical-potential-the-cost-of-adding-an-atom) is to matter what temperature is to energy. Atoms move from high to low chemical potential.

### Read the formula as crowding plus cost

For a dilute gas with extra potential energy $u$, the energy of every atom shifts by $u$ and

$$
\mu=\underbrace{k_BT\ln\frac{N\Lambda^3}{V}}_{\text{crowding}}+\underbrace{u}_{\text{cost}}.
$$

The first term counts how crowded the system is. It is low when there are many empty states per atom. The second term is the energy an atom must pay to be there. An atom in A looks across the door and compares both. It is worth paying $u$ to enter B if B is empty enough. Setting $\mu_A=\mu_B$ recovers the density ratio found above.

This explains the mountain. The thin air at the top is less crowded but costs more energy. The two effects cancel, so $\mu$ is the same at every height in an isothermal atmosphere at equilibrium. Real air is stirred and heated from below, so this is an idealization.

### The matching entropy derivative

With particle number included, $dF=-S\,dT-P\,dV+\mu\,dN$. Since $E=F+TS$,

$$
dE=T\,dS-P\,dV+\mu\,dN.
$$

Solving for $dS$ puts three equilibrium conditions in one line:

$$
dS=\frac1T\,dE+\frac PT\,dV-\frac{\mu}{T}\,dN.
$$

| What can cross | What becomes equal at equilibrium |
|---|---|
| Energy | $1/T$ |
| Volume, by a movable wall, together with energy | $P/T$ and $1/T$ |
| Matter, together with energy | $\mu/T$ and $1/T$ |

The minus sign has a meaning. For the dilute gas, $-\mu/(k_BT)=\ln[V/(N\Lambda^3)]$ when $u=0$, the logarithm of the number of states available per atom. A very negative $\mu$ describes a system with plenty of room.

### Worked example: the least work to compress a gas

A compressor takes one mole of an ideal gas from $1$ to $10\,\mathrm{bar}$ at $298.15\,\mathrm K$. What is the least work it must do?

1. **Reason.** The energy of an ideal gas depends only on temperature, so the compressed gas has no more energy than before. The work pays for crowding. Each atom has ten times fewer states to choose from.
2. **Estimate.** The cost should be a few $RT$, with $RT=2.48\,\mathrm{kJ/mol}$.
3. **Calculate.** $\Delta\mu=RT\ln10=5.71\,\mathrm{kJ/mol}$. In steady flow this difference is the least work of isothermal compression. The same number of joules must leave as heat.

A real compressor needs more. The ratio of the two measures how well it is designed.

## A small system open to a reservoir

Part I put a small system in contact with a large energy reservoir and derived [the canonical distribution](finite-reservoir-and-canonical-ensemble.html). Repeat the argument with a door. The small system can hold any number of atoms $N$. When it is in a microstate $s$ with energy $E_s$ and $N_s$ atoms, the reservoir is left with less of both.

Every microstate of the combined system is equally likely. The probability of $s$ is therefore proportional to the number of reservoir microstates that remain, $e^{S_R/k_B}$. The system is tiny compared with the reservoir, so what it takes is a small step on the reservoir's entropy hillside. Only the slopes matter, and the differential above supplies them. They are $1/T$ for energy and $-\mu/T$ for atoms. Taking $E_s$ and $N_s$ from the reservoir changes its entropy by

$$
\Delta S_R=-\frac{E_s}{T}+\frac{\mu N_s}{T},
$$

with $T$ and $\mu$ the constants of the large reservoir. Therefore

$$
\boxed{P_s=\frac{e^{-(E_s-\mu N_s)/(k_BT)}}{\Xi}},\qquad
\Xi=\sum_s e^{-(E_s-\mu N_s)/(k_BT)}=\sum_{N=0}^{\infty}e^{\mu N/(k_BT)}Z_N.
$$

This is the grand canonical distribution, and $\Xi$ is the grand partition function. Read the exponent as a price list. Each unit of energy costs $1/T$ of reservoir entropy, and each atom refunds $\mu/T$. For a dilute reservoir $\mu$ is negative, so the refund is really a second charge.

The mean and variance follow by differentiation, as they did for energy:

$$
\boxed{\langle N\rangle=k_BT\left(\frac{\partial\ln\Xi}{\partial\mu}\right)_{T,V}},\qquad
\boxed{\operatorname{Var}(N)=k_BT\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T,V}}.
$$

<details class="scientific-extension">
<summary>Mathematics: where the two formulas come from</summary>

Write $\beta=1/(k_BT)$. Differentiating $\Xi=\sum_se^{-\beta(E_s-\mu N_s)}$ with respect to $\mu$ brings down a factor $\beta N_s$ from every exponent:

$$
\frac{\partial\ln\Xi}{\partial\mu}=\frac{\sum_s\beta N_se^{-\beta(E_s-\mu N_s)}}{\Xi}=\beta\langle N\rangle .
$$

The derivative of a logarithm is an average. Differentiate once more. The derivative acts on the sum and on the $\Xi$ below it, and gives

$$
\frac{\partial\langle N\rangle}{\partial\mu}=\beta\left(\langle N^2\rangle-\langle N\rangle^2\right).
$$

The first derivative measures the center of a distribution and the second measures its width. Part I found the same pattern for energy.

</details>

The second result has the same form as the [link between energy fluctuations and heat capacity](partition-function-and-thermal-response.html). A system whose number of atoms responds strongly to $\mu$ also fluctuates strongly in number. Because a variance cannot be negative, adding matter at fixed $T$ and $V$ never lowers $\mu$.

### Pressure from the open system

Place two identical open boxes side by side. If they are large enough to ignore what happens at their common boundary, their microstates combine independently and $\Xi$ multiplies. So $\ln\Xi$ is proportional to volume. Pressure measures how fast it grows, $P=k_BT(\partial\ln\Xi/\partial V)_{T,\mu}$, and proportionality gives

$$
\boxed{PV=k_BT\ln\Xi}.
$$

This holds for any large uniform system, with or without interactions.

## Ask the states, not the atoms

The open system also gives a simpler picture of the ideal gas. Counting labeled atoms required the correction $N!$. An open system lets us ask a different question. Take one translational state at a time and ask whether it is empty or occupied.

In a dilute gas double occupation is so rare that it can be ignored. Each state then has two possibilities. Empty has weight $1$. Occupied has weight $e^{-(\varepsilon-\mu)/(k_BT)}$. The two-state unit has returned, with gap $\varepsilon-\mu$:

$$
x=\frac{1}{1+e^{(\varepsilon-\mu)/(k_BT)}}\approx e^{-(\varepsilon-\mu)/(k_BT)}\ll1.
$$

Now the gap depends on the reservoir. A gas is an enormous collection of two-state units that are almost always empty. For argon at room conditions the lowest states are occupied about once in $10^7$ looks.

Add over all states. With $q=\sum e^{-\varepsilon/(k_BT)}=V/\Lambda^3$,

$$
\langle N\rangle=e^{\mu/(k_BT)}\,\frac{V}{\Lambda^3},\qquad \ln\Xi=\langle N\rangle .
$$

The first equation is the chemical potential of the previous articles, now solved for the number of atoms. The second, with $PV=k_BT\ln\Xi$, is the ideal-gas law. No atom was ever labeled, so no $N!$ was needed. It reappears when the sum is arranged by atom number, because $\Xi=\sum_N\langle N\rangle^N/N!=e^{\langle N\rangle}$.

### How many atoms are in the window?

The same sum gives the probability of finding exactly $N$ atoms in the open volume:

$$
P(N)=\frac{\langle N\rangle^Ne^{-\langle N\rangle}}{N!},\qquad
\operatorname{Var}(N)=\langle N\rangle,\qquad
\boxed{\frac{\sigma_N}{\langle N\rangle}=\frac{1}{\sqrt{\langle N\rangle}}}.
$$

This Poisson distribution is the limit of many coins that rarely land heads.

<details class="scientific-extension">
<summary>Mathematics: from coins to the Poisson distribution</summary>

Let $M$ atoms share a large container, and let a small window hold a fraction $p$ of the volume. The number in the window is binomial:

$$
P(N)=\frac{M!}{N!\,(M-N)!}\,p^N(1-p)^{M-N}.
$$

Make $M$ large and $p$ small while $Mp=\langle N\rangle$ stays fixed. For $N\ll M$ the ratio $M!/(M-N)!$ is a product of $N$ factors, each close to $M$, so it approaches $M^N$. The last factor is a [tiny effect repeated many times](mathematics-for-many-particles.html#what-happens-when-something-is-small), $(1-p)^M\to e^{-Mp}$. Together they give $\langle N\rangle^Ne^{-\langle N\rangle}/N!$.

</details>

Predict what a small window in a gas contains before using the experiment. At $298.15\,\mathrm K$ and $1\,\mathrm{bar}$ each atom has about $41\,\mathrm{nm^3}$ to itself. A cube with $1\,\mathrm{nm}$ sides should almost always be empty. A cube with $10\,\mathrm{nm}$ sides should hold about $24$ atoms, give or take $5$. A cube with $1\,\mathrm{\mu m}$ sides holds $2.4\times10^7$, with a spread of only $0.02$ percent.

{{experiment:a-window-in-a-gas}}

### The sky is blue because air is uneven

Consider a cube $400\,\mathrm{nm}$ on a side, about one wavelength of blue light. At room conditions it holds about $1.6$ million molecules, and the number wanders by about $0.08$ percent. That sounds negligible.

If the air were perfectly even, the light scattered sideways by one small region would be cancelled by light from another region, and the sky away from the sun would look dark. The cancellation fails because neighboring regions hold slightly different numbers of molecules. Short waves scatter more strongly than long ones, so [the light that reaches us sideways is mostly blue](https://desy.de/user/projects/Physics/General/BlueSky/blue_sky.html). The color of the sky is a daily sign that air is made of a finite number of molecules.

### When does density settle down?

In a pore or a cell, a density is an average over rare visits. In a pipe or a tank it is as steady as any other property. The grand canonical and canonical descriptions then give the same thermodynamics, for the same reason that fixed energy and fixed temperature did in Part I.

## What the model leaves out

- **Interactions.** The equality of $\mu$ and the grand canonical distribution hold for real fluids. The formula for $\mu$ and the Poisson distribution do not. Attractions make atoms cluster and increase the fluctuations of $N$. Near a critical point these become very large.
- **Rates.** Equal $\mu$ tells us where flow stops. It does not say how fast atoms pass through the door.
- **Several species.** Each species has its own chemical potential. A membrane that passes only one species equalizes only that one.
- **Crowded states.** When states are not rarely occupied, the rules for bosons and fermions replace the approximation used here.

One result deserves a second look. A place that holds one atom at most is a two-state unit whose gap is set by the reservoir. In a gas such places are almost always empty. On a surface, or in the pocket of a protein, an attractive energy can fill them. We will return to binding later.

First we must face the assumption that has carried us since the first two-state unit. Every particle so far ignored every other particle. Real molecules attract and repel, and that is what separates an ideal gas from a real one.

## Right for the wrong reason?

**You see:** the number of molecules in a small window fluctuates, and the relative fluctuation is $1/\sqrt N$.

**Your explanation:** molecules wander in and out independently.

**A rival:** the detector is noisy, and any noise shrinks when you average.

**What would decide?** Change the gas instead of the detector. Real noise of the detector does not know about attraction. The counts do. If you bring the gas near its critical point at the same average density, the fluctuations of the molecules grow enormously, and the noise of the detector stays the same.

## Test your intuition

Answer each question in words before opening the reply.

**Two tanks of the same gas at the same temperature are connected. One stands at the top of a tall tower. At equilibrium, which quantity is equal in both: pressure, density, or chemical potential?**

<details><summary>Compare your reasoning</summary>

Only the chemical potential. The upper tank charges each molecule extra energy, so it ends up less crowded. Equal pressure would mean equal crowding, and molecules would then still move down to the cheaper place.

</details>

**A gas fills a porous solid until equilibrium. Its density inside the pores is twenty times the density outside. Does that violate the idea that matter spreads out?**

<details><summary>Compare your reasoning</summary>

No. The pores must offer energy in return for crowding. The factor of twenty tells us the size of the attraction, $k_BT\ln20\approx3k_BT$ per molecule. Crowding without such a benefit would not last.

</details>

**You heat the solid while keeping the outside density fixed. Do the pores hold more or less gas?**

<details><summary>Compare your reasoning</summary>

Less. The energy benefit stays the same, but $k_BT$ grows, so the benefit matters less than the extra room outside. This is how adsorbents are regenerated.

</details>
