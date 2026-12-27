<!-- A reaction through a wire | A voltage is a free energy per charge. Get one from a mere difference in crowding, from a nerve, and use one to measure what cannot be weighed. -->
**Play first.** Two beakers hold the same salt in the same water. One has a lot of it and the other a little. A copper wire dips into each. No chemical reaction can happen that is not the same on both sides. Will a voltmeter show anything? [Guess, and then connect it](../lab/voltage-and-current.html#a-voltage-from-counting).

## In plain words

Drop a piece of zinc into a solution of copper ions. The zinc dissolves, copper appears, and the liquid gets warm. The zinc atoms have handed their electrons to the copper ions, directly, in a crowd, and all the profit became heat.

Now separate the two. Put the zinc in one beaker and the copper ions in another, and connect them by a wire. The zinc still wants to give electrons, and the copper ions still want them. But the electrons have to walk through your wire to get there. On the way they can turn a motor.

How strong is the push? The reaction releases 212 kilojoules of free energy for each mole of zinc, and each zinc atom gives two electrons. So one mole of *electrons* carries 106 kilojoules. A mole of electrons is a charge of 96 485 coulombs. Divide, and you get 1.1 joules for each coulomb.

A joule per coulomb has a name. It is a volt. **A voltage is a free energy, shared among the electrons.**

## Work that is not from a volume

At constant temperature and pressure the free energy $G$ falls in every process that runs by itself. We used this to find [where a reaction stops](when-molecules-react.html). But $-\Delta G$ is more than a sign. It is the [largest work](equilibrium-relations-and-process-paths.html) that you can get out, apart from pushing back the atmosphere.

Let $z$ moles of electrons pass through the wire for each mole of reaction, against the voltage $E$. The electrical work is $zFE$, with $F=96\,485\,\mathrm{C/mol}$. If you let them pass slowly, nothing is wasted:

$$
\boxed{\Delta G=-zFE}
$$

Three remarks before we use it.

- **It is a rate of exchange.** One volt is worth $96.5\,\mathrm{kJ}$ for a mole of electrons. A chemical bond is worth a few hundred. This is why batteries give one to four volts, and not a hundred.
- **Thermal motion is worth 26 millivolts.** This is $RT/F$ at room temperature. A voltage of $1.1\,\mathrm V$ is $43$ times as much. The copper ions have hardly a chance to come back.
- **Doubling the battery does not double the voltage.** Twice the zinc gives twice the energy *and* twice the charge. Voltage is like a temperature or a pressure. It does not know the size.

## A battery without a reaction

Now the puzzle of the beginning. Both beakers hold copper ions, one at $1\,\mathrm{mol/L}$ and one at $0.01$. On both sides the same thing can happen: an ion becomes a copper atom, or an atom becomes an ion. The energies are the same. So nothing is gained?

Something is. Ions in the dilute beaker have more room. If one ion leaves the crowded side and another one appears on the empty side, the number of arrangements grows. The chemical potential of a dilute ion is $\mu=\mu^\circ+RT\ln c$. The standard parts cancel, and what remains is

$$
E=\frac{RT}{zF}\ln\frac{c_{\rm rich}}{c_{\rm poor}} .
$$

Every factor of ten gives $59.2\,\mathrm{mV}$ at $25\,^\circ\mathrm C$ for an ion with one charge, and half as much for copper with two.

{{experiment:a-voltage-from-counting}}

Where does the energy come from? Let one liter of a solution with $1\,\mathrm{mol/L}$ and one liter with $0.01$ become equal. The experiment gives $1.6\,\mathrm{kJ}$ of work, enough to lift one kilogram by 160 meters. But the ions have the same energy before and after. So the liquid must take this energy as *heat from the room*. It is the same story as [a gas that expands slowly](ideal-gas.html) and keeps its temperature. Thermal motion does the work, and the growing number of arrangements pays for it.

## Nernst's equation {#nernst-equation}

Put the two parts together, a reaction *and* a crowding. For any cell

$$
\boxed{E=E^\circ-\frac{RT}{zF}\ln Q}
$$

Here $E^\circ=-\Delta G^\circ/zF$ is the voltage when every substance is in its standard state, and $Q$ is the ratio of activities that you know from the [equilibrium constant](when-molecules-react.html#the-equilibrium-constant), at this moment. [Walther Nernst](../people/walther-nernst.html) found this relation in 1889, when he was 25.

Look at two limits. At the beginning $Q$ is small, and the voltage is a little above $E^\circ$. While the cell runs, $Q$ grows and the voltage falls. When $Q=K$, it is zero. **A dead battery is a chemical equilibrium.**

For zinc and copper $\ln K=zFE^\circ/RT=2\times1.10/0.0257=86$, so $K\approx10^{37}$. You could never measure this number by looking for the last copper ion. A voltmeter gives it in a second.

## A nerve is a concentration cell

A muscle fiber of a frog keeps $140\,\mathrm{mmol/L}$ of potassium ions inside. The blood has $2.5$. The wall has channels that let potassium pass and hardly anything else.

A few potassium ions leave, because outside it is less crowded. But they carry charge. Those left behind have no partner for their negative charge any more. The inside becomes negative and pulls the next ions back. At which voltage do as many return as leave?

You know the answer: $25.3\,\mathrm{mV}\times\ln(2.5/140)=-102\,\mathrm{mV}$. The [measured value](https://doctorlib.org/physiology/medical/33.html) is about $-94\,\mathrm{mV}$.

{{experiment:a-nerve-at-rest}}

This is close, and it is not equal. What is missing? The blood also holds a lot of sodium, about $120\,\mathrm{mmol/L}$, and almost none is inside. If the wall lets sodium pass only one hundredth as easily as potassium, some will enter. Count both:

$$
E=\frac{RT}{F}\ln\frac{[\mathrm K]_{\rm out}+\alpha[\mathrm{Na}]_{\rm out}}{[\mathrm K]_{\rm in}+\alpha[\mathrm{Na}]_{\rm in}} .
$$

With $\alpha=0.01$ we find $-92\,\mathrm{mV}$. But notice what we have given up. Two ions with different preferences cannot both be at equilibrium. Sodium leaks in and potassium leaks out all the time. This is a **steady state** and not an equilibrium. The cell must pump them back, and it pays for it with food.

A nerve signal is a short opening of the sodium gates. For a millisecond $\alpha$ becomes large, and the voltage jumps.

## A quarrel about a frog

In the 1780s Luigi Galvani saw the legs of a dead frog twitch when he touched them with two metals. He thought that the electricity was in the animal. [Alessandro Volta](https://spectrum.ieee.org/voltaic-pile-first-battery) first agreed. Then he came to another view: the frog was only a sensitive instrument, and the *metals* were the source. To prove it, he took the frog away. He stacked discs of zinc and copper with wet cardboard between them, and in 1800 he wrote to the Royal Society about it. It was the first battery.

Who was right? Volta won the argument and gave his name to the unit. But there *is* electricity in the animal, as you have just calculated. Both had made a true observation, and both had one explanation too few.

## Worked example: weigh what you cannot see

Silver chloride hardly dissolves in water. How much does?

**Reason first.** It is so little that you cannot weigh it. But a voltage is a logarithm. A tiny concentration is a comfortable number of millivolts. So look for two electrodes whose *difference* is the dissolving itself:

$$
\begin{aligned}
\rm AgCl+e^-&\to\rm Ag+Cl^- & E^\circ&=0.2223\,\mathrm V\\
\rm Ag^++e^-&\to\rm Ag & E^\circ&=0.7996\,\mathrm V
\end{aligned}
$$

Subtract the second from the first, and the metal and the electron disappear. What remains is $\rm AgCl\to Ag^++Cl^-$.

**Calculate.** $E^\circ=0.2223-0.7996=-0.5773\,\mathrm V$. It is negative, so the salt does not like to dissolve. Then $\ln K=-0.5773/0.02569=-22.5$, and $K=1.74\times10^{-10}$. In pure water both ions are equally frequent: $c=\sqrt K=1.3\times10^{-5}\,\mathrm{mol/L}$. This is $1.9$ milligrams in a liter.

**Judge.** The [listed solubility product](https://en.wikipedia.org/wiki/Silver_chloride) is $1.77\times10^{-10}$. We agree within 2%. Our two [electrode potentials](https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page)) are known to four digits. An error of one millivolt would change $K$ by 4%. This is the other side of a logarithm. It makes small things visible, and it makes small errors large.

## What to watch for

- **No current.** All these voltages belong to a cell that is asked for nothing. As soon as you want a current, you pay. The [article on fuel cells](a-fuel-cell-in-a-hurry.html) shows how much.
- **Concentrations or activities?** Ions [feel each other](ions-in-solution.html) already at a few millimoles per liter. At $1\,\mathrm{mol/L}$ the formula with concentrations is only a guide.
- **The bridge.** The two beakers need a connection through which other ions can move. It adds a few millivolts of its own.
- **One electrode alone has no voltage.** Tables list each electrode against hydrogen. Only differences are measured.

## What we have, and what is missing

A voltmeter reads a chemical potential. We used it for ions in water, where every ion has its own space. But the most useful batteries store ions in a *solid*, where there is a limited number of places. [What does the voltage do](a-battery-is-a-crowded-lattice.html) when the places run out?

## Right for the wrong reason?

**You see:** a lemon with a zinc nail and a copper coin gives almost one volt and lights a small lamp with a few friends.

**Your explanation:** the lemon contains energy, and the metals conduct it to the outside.

**A rival:** the energy is in the zinc. The lemon only lets the ions pass and supplies acid.

**What would decide?** Take two copper coins, and the lemon gives nothing. Replace the lemon by vinegar, and little changes. Weigh the nail before and after a week. If the rival is right, the lost mass tells you the charge that has passed: one gram of zinc for $2950\,\mathrm C$. The workbook [What powers the lemon?](../workbooks/what-powers-the-lemon.html) lets you do it.

## Test your intuition

**You warm a concentration cell. Does its voltage rise or fall? And that of a zinc–copper cell?**

<details><summary>Compare your reasoning</summary>

The concentration cell lives from entropy alone, and entropy is worth more when it is warm. Its voltage grows in proportion to $T$. In general $(\partial E/\partial T)_P=\Delta S/zF$. For a real reaction $\Delta S$ can have either sign. For zinc and copper it is small, so the voltage hardly moves.

</details>

**You mix the two beakers in one. You lose the voltage. Where did the energy go?**

<details><summary>Compare your reasoning</summary>

Nowhere. In an ideal mixture the energy is the same before and after, and the temperature does not change. What you have lost is a *chance*: the chance to turn heat of the room into work. This is [lost work](lost-work-and-separation.html) in its purest form.

</details>

**Can a battery become cold while it runs?**

<details><summary>Compare your reasoning</summary>

Yes, if $\Delta S>0$ and you use it very slowly. Then it takes in the heat $T\Delta S$ and turns it into work, in addition to the heat of reaction. In practice the losses from a real current usually hide this effect.

</details>
