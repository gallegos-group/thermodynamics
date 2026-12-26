<!-- The demon and the second law | Try to beat the second law with Maxwell, Smoluchowski, Szilard, and Landauer, and find where each attempt pays. -->
## An invitation to cheat

The second law says that heat does not pass by itself from cold to hot. If heat is only the motion of molecules, a sufficiently clever being should be able to get around it. For more than a century, some of the best physicists have tried. None expected to succeed. Each wanted to learn exactly where the attempt fails.

Try to find the flaw yourself before opening each reply.

## 1867: a being who can see molecules

[James Clerk Maxwell](james-clerk-maxwell.html) described the being in a letter in 1867 and in his Theory of Heat in 1871. A box of gas is divided by a wall with a small hole. The being watches the molecules and opens the hole to let fast ones pass to the right and slow ones to the left. The right side becomes hot and the left side cold. No work is done.

**Which fact about a gas makes this possible at all?**

<details><summary>Compare your reasoning</summary>

At a single temperature the molecules have a [wide range of speeds](../concepts/gas-of-particles.html#how-fast-do-the-atoms-move). Temperature fixes the average. There are always fast molecules on the cold side for the being to select.

</details>

Maxwell did not think that he had found an engine. He wanted to show that the second law has only statistical certainty. It holds for us because we handle molecules in enormous crowds and cannot sort them one at a time.

## 1912: replace the being with a machine

Perhaps no intelligence is needed. Put a tiny door on the hole, with a weak spring, that opens only to the right. Molecules coming from the left push it open. Molecules from the right push it shut. The gas should collect on the right.

**Build it in your mind and let it run. What happens to the door?**

<details><summary>Compare your reasoning</summary>

A door that one molecule can open must be very light with a very weak spring. It is struck constantly and comes to the temperature of the gas. It then flaps open and shut by its own thermal motion, and molecules pass back through it. [Marian Smoluchowski](marian-smoluchowski.html) saw that the device sorts nothing once it is as warm as what it sorts.

If you could keep the door cold, it would work. You would then have a machine running between a warm gas and a cold door, and Carnot permits that.

</details>

Smoluchowski left one possibility open. A device operated by an intelligent being might still succeed.

## 1929: one molecule is enough

[Leo Szilard](leo-szilard.html) took up that possibility and removed every detail that did not matter. His gas is a single molecule in a box held at temperature $T$.

1. Slide in a partition at the middle.
2. Find out which side the molecule is on.
3. Attach a weight so that the molecule pushes the partition toward the empty side and lifts it.
4. When the partition reaches the end, remove it. The box is as it was.

**How much work can be obtained in one cycle? Where does the energy come from?**

<details><summary>Compare your reasoning</summary>

An ideal gas with $N=1$ expands from $V/2$ to $V$ at constant temperature:

$$
W=\int_{V/2}^{V}\frac{k_BT}{V'}\,dV'=k_BT\ln2 .
$$

At $298\,\mathrm K$ this is $2.9\times10^{-21}\,\mathrm J$. The energy enters as heat from the surroundings. The gas has returned to its first state, and heat from a single reservoir has become work. This is exactly what the second law forbids.

</details>

**Something must have changed. Go through the four steps and look for the hidden cost.**

<details><summary>Compare your reasoning</summary>

Without step 2 you do not know which way to attach the weight, and the engine gives nothing on average. Szilard concluded that learning the answer must itself produce entropy, at least $k_B\ln2$ on average. That pays for the work exactly.

Notice what this means. A yes-or-no answer, the smallest piece of knowledge there is, is worth $k_BT\ln2$ of work. Szilard wrote this nineteen years before [Claude Shannon](claude-shannon.html) made such an answer the unit of information.

</details>

## 1961: the cost of forgetting

Szilard's conclusion had a weakness. He showed that a cost must exist, and did not show that every possible measurement has to pay it.

[Rolf Landauer](rolf-landauer.html), at IBM, was asking how little energy a computer could use. He found one kind of operation with an unavoidable cost. Resetting a memory to zero, whatever it held before, turns two possible states into one. The number of possibilities for the memory has been halved, so the surroundings must gain at least $k_B\ln2$.

Charles Bennett put the pieces together two decades later. A measurement can in principle be made without cost. The demon must write down each result. To run in a cycle, it must eventually clear its memory, and there it pays.

**A demon has an enormous blank memory and never erases it. Has it beaten the second law?**

<details><summary>Compare your reasoning</summary>

For a while it turns heat into work, and it does not return to its starting state. Its memory, once blank, fills with a random record. A blank memory is a resource, like a compressed gas. When it is used up the demon must stop or start paying.

</details>

In 2012 Antoine Bérut and coworkers built a one-bit memory from a tiny bead held in two traps of light. When they erased it slowly, the average heat released approached $k_BT\ln2$.

## Is the case closed?

Most physicists accept the account of Landauer and Bennett. Some philosophers of physics do not find it complete. They ask whether the argument proves the second law or quietly assumes it. If the demon is an ordinary physical system in thermal equilibrium, the second law applies to it from the start, and information adds nothing. If it is not, why should the law hold? The [review by Owen Maroney](../references/index.html#maroney-sep) sets out both sides.

You have the tools to form a view. The article on [entropy and coarse-graining](../concepts/entropy-of-coarse-graining.html) gives the exact relation between knowing a macrostate and the entropy that remains.

## Carry it further

1. For each attempt, complete the sentence: it fails because the designer forgot that...
2. Your phone's memory holds about $10^{12}$ bits. What is the least heat needed to erase all of it at room temperature? Why does the phone become warm for other reasons entirely?
3. Design your own demon. Exchange designs with a classmate and find where each one pays.
