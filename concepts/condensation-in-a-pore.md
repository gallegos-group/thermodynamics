<!-- Condensation in a pore | Combine crowding, attraction, and a wall in one functional. Watch a gas condense too early, refuse to leave, and fill a fuel tank. -->
**What to bring.** [When a crack fills and empties](when-a-crack-fills-and-empties.html) tells this story with a spreadsheet, and is a good place to start. You also need [why a fluid splits in two](why-a-fluid-splits-in-two.html), [the edge of a liquid](interfaces-and-nucleation.html), and [crowds against a wall](crowds-against-a-wall.html).

## In plain words

A molecule in the open air has nobody to hold on to. On a wall it has the wall. In a narrow crack it has a wall on *both* sides, and soon neighbors too. It can stay there, although outside it is far too dry for a drop to form.

You can estimate when a crack fills with water. The liquid in it has a hollow surface, which pulls like a stretched skin. For a crack of width $w$ at room temperature the rule is roughly

$$
\ln(\text{humidity})\approx-\frac{1.05\ \mathrm{nm}}{w}.
$$

- A crack of 100 nm fills at 99% humidity.
- One of 4 nm fills at 77%.
- One of 2 nm fills at 59%, on an ordinary summer day.

**The narrower the crack, the earlier it fills.** This is why the small bag of silica gel in a new pair of shoes keeps them dry, and why sand on the beach holds together well enough to build a castle.

But the last line should make you suspicious. Two nanometers is seven water molecules. Does it make sense to speak of the *surface* of something seven molecules wide? No. This article does better.

## Why does a sponge hold water in dry air?

Silica gel pulls water out of air that is far from saturated. Charcoal holds nitrogen as a liquid at a pressure where nitrogen should be a gas. A pore seems to change the rules of phase equilibrium.

**A first guess.** In a pore whose walls love the liquid, the surface of the liquid is hollow. Its [surface tension](interfaces-and-nucleation.html#pressure-inside-a-small-drop) then pulls on the liquid and lowers its pressure. The molecules become more comfortable, so the liquid can exist below the saturation pressure. For a slit of free width $w$ the Kelvin equation reads

$$
\ln\frac{P}{P_0}=-\frac{2\gamma v}{w\,k_BT}.
$$

For nitrogen at $77\,\mathrm K$ the numbers are $\gamma=8.9\,\mathrm{mN/m}$ and $v=0.058\,\mathrm{nm^3}$ per molecule. A slit of $10\,\mathrm{nm}$ should fill at about $P/P_0=0.91$, one of $1\,\mathrm{nm}$ at $0.38$.

**Do you trust the second number?** A slit of $1\,\mathrm{nm}$ holds three molecules side by side. A hollow surface with a tension makes no sense there.

## Put the pieces together

We now have everything for a better answer. Write the free energy of the fluid as a functional with four parts:

$$
\boxed{\Omega[\rho]=\underbrace{F_{\rm ideal}}_{\text{freedom}}+\underbrace{F_{\rm hard}}_{\text{crowding}}+\underbrace{\frac12\iint\rho(\mathbf r)\rho(\mathbf r')\,u_{\rm att}(|\mathbf r-\mathbf r'|)}_{\text{attraction}}+\underbrace{\int\rho\,(V-\mu)}_{\text{wall and reservoir}}} .
$$

The crowding part is [fundamental measure theory](crowds-against-a-wall.html#from-rods-to-spheres). The attraction is treated on average, as [van der Waals did](from-crowding-and-attraction-to-an-equation-of-state.html), but now over the actual profile. The wall is the [landscape of graphite](fluids-in-an-external-field.html#the-landscape-near-a-wall).

For a uniform fluid this is an improved van der Waals equation. In a slit it gives the density at each point. No parameter is fitted to adsorption data. We take the size and attraction of nitrogen from its properties as a gas and liquid, and those of carbon from graphite.

{{experiment:fill-a-pore}}

## What the pore does

**Layers first.** At one hundred-thousandth of the saturation pressure the walls are nearly bare. By one thousandth each has a complete layer.

**A sudden filling.** In a slit of $3\,\mathrm{nm}$ the middle stays a gas until, at some pressure, it fills at once. This is a [phase transition](why-a-fluid-splits-in-two.html), moved by the walls. It is called **capillary condensation**.

**A narrow pore fills smoothly or in one step near the vacuum.** In a slit of $1\,\mathrm{nm}$ the two walls share their molecules, and it fills at $P/P_0$ near $10^{-5}$.

**When does the pore prefer the liquid?** Compare the grand potential $\Omega$ of the filled and the unfilled slit. They cross at one pressure:

| Distance of the planes (nm) | Kelvin equation | Our functional |
|---:|---:|---:|
| $3$ | $0.70$ | $0.25$ |
| $4$ | $0.77$ | $0.44$ |
| $5$ | $0.81$ | $0.56$ |

For the Kelvin equation the free width is the distance minus $0.34\,\mathrm{nm}$. The two answers approach each other only slowly.

**Who is wrong?** Both, for different reasons. The Kelvin equation ignores the layers that already narrow the slit and the pull of the walls on the middle. Our functional treats attraction on average and makes nitrogen too cohesive: its critical temperature comes out as $144\,\mathrm K$, and nature has $126$. A wrong number does not make the comparison useless. It tells you which part to improve next.

## A pore that remembers

Fill the slit, then lower the pressure. The liquid stays, far below the pressure at which it formed. The curve makes a loop, called **hysteresis**. The system gives two answers to the same question, depending on its past.

We know the reason from the bulk. Between two stable states lies a [barrier](why-a-fluid-splits-in-two.html). To fill, the gas in the middle must first form a bridge of liquid. To empty, the liquid must first form a bubble. Our calculation cannot make a bubble in the middle of a layer, so it follows each branch to its very end. A real pore with open ends can retreat from the ends, and it empties close to the pressure of equal $\Omega$.

**Two stories for one loop.** Loops in real materials can also have another cause. A wide cavity with a narrow neck cannot empty before the neck does. The first story is about time and barriers in one pore. The second is about the way pores are connected. Both give a loop. How could you separate them? Change the temperature, change the gas, or scan: turn around halfway through the filling and see which path the system takes.

**Heat the pore.** The loop shrinks and disappears well below the critical temperature of the bulk. In a silica with pores of $2.6\,\mathrm{nm}$ radius, hexafluoroethane lost its sudden condensation at [$255\,\mathrm K$, although its bulk critical temperature is $293\,\mathrm K$](https://pubs.rsc.org/en/content/articlehtml/2003/cp/b207515f). In a narrow space each molecule has fewer neighbors, so less warmth is needed to win against their attraction.

## Is the theory any good?

Theories should face a judge. Experiments on real carbons mix many pore sizes, so we choose a cleaner one: a molecular simulation of exactly the same model. It moves, inserts, and deletes single molecules according to their weights, and it makes no approximation except for its limited size and length.

For methane at $298\,\mathrm K$, at nine pressures up to $110\,\mathrm{bar}$ in slits of $0.76$, $1.14$, and $2.0\,\mathrm{nm}$, the functional deviates by $6$ percent on average and $17$ percent at worst. The simulation needed minutes on four processors. The functional needs a fraction of a second in your browser. You see the comparison as gold points in the next experiment.

What does this test show? It tests the functional. It does not test whether methane is a round ball or whether graphite is smooth. For that you need measurements.

## Worked example: a tank full of holes

Natural gas can be stored at $65\,\mathrm{bar}$ in a tank filled with porous carbon. The engine stops when the pressure falls to $5\,\mathrm{bar}$. Which pore is best?

1. **Intuition.** Strong attraction stores more. The narrowest slit that admits methane should win.
2. **Predict.** In a slit of $0.76\,\mathrm{nm}$ the energy is about $9\,k_BT$. It should be nearly full at $1\,\mathrm{bar}$ already.
3. **Calculate.** Use the experiment.
4. **Read.** The $0.76\,\mathrm{nm}$ slit stores $11.5\,\mathrm{mmol/cm^3}$ but keeps $9.7$ of it. It delivers $1.8$, less than the $2.9$ of an *empty* tank. A slit of $1.5\,\mathrm{nm}$ delivers $9.2$.
5. **Judge.** The intuition answered the wrong question. The best sorbent must [let go as well as hold](sites-that-fill.html#one-guest-per-site). Our numbers count only the space between the planes. The carbon itself, the gaps between grains, and the heat of adsorption all lower them.

{{experiment:a-tank-full-of-holes}}

Simulations by others also found the best storage for [a carbon whose pores hold two layers](https://www.osti.gov/biblio/6368892). The answer depends on the filling pressure, the emptying pressure, and the temperature, and that is a reason to have a model instead of a rule.

## Where to go from here

You can now replace each part of the functional:

- Join the spheres to chains or give them sticky spots, as in [SAFT](assembling-saft.html), and study oils and water in rock.
- Shake the wall: a flexible framework can open when gas enters.
- Charge the wall and the fluid. That is the [next article](charged-walls.html).

## Test your intuition

Answer each question in words before opening the reply.

**The walls of a slit repel the liquid. What happens near saturation?**

<details><summary>Compare your reasoning</summary>

The reverse. The liquid in the pore turns into gas although the liquid outside is stable. Water between two waxy plates can evaporate from the gap, which pulls the plates together.

</details>

**A mixture of methane and ethane meets a narrow pore. Which one wins at low pressure, and does this change at high pressure?**

<details><summary>Compare your reasoning</summary>

At low pressure ethane wins, because it is attracted more strongly. At high pressure room becomes scarce, and the smaller methane fits into gaps that ethane cannot use. The selectivity can fall.

</details>

**Your calculated isotherm agrees with a measured one after you adjusted the pore size. Have you measured the pore size?**

<details><summary>Compare your reasoning</summary>

You have found a size that is consistent with the data if the model is right. Errors in the wall attraction can hide in the size. Test the prediction for another gas or temperature with the same size.

</details>
