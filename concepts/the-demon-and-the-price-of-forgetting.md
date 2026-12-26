<!-- A demon and the price of forgetting | Give a demon a chance to beat the second law, and find what it has to pay. -->
A wall with a tiny door divides a gas. A very small and quick being sits at the door. When a fast molecule comes from the left, it opens. When a slow one comes from the right, it opens too. After a while the right side is hot and the left side is cold. Nobody has done any work.

James Clerk Maxwell described this being in [a letter of December 1867](https://en.wikipedia.org/wiki/Maxwell%27s_demon). William Thomson later named it the demon. The demon does not break the conservation of energy. It breaks the second law. Where is the mistake?

Write down your answer before you read on. People argued about this for more than a century, so you are in good company.

## Three guesses

**The door costs work.** Perhaps, but a door can be as light and as smooth as you like. We may make this cost as small as we want.

**Nothing so small can exist.** Replace the demon with a trapdoor on a weak spring that opens only one way. A door that is light enough to be pushed by a single molecule is also shaken by the heat of the gas. It flaps at random and lets molecules through both ways. This explains why simple machines fail. But a clever being could watch and decide. Does every clever being fail too?

**Knowledge has a price.** In 1929 Leo Szilard stripped the puzzle to its core, and we follow him.

## An engine with one molecule

Put one molecule in a box at temperature $T$. Slide a wall into the middle. The molecule is now on the left or on the right. Look where it is, and let it push the wall outward like a piston. The gas of one molecule expands to twice its volume and takes in heat from the surroundings:

$$
W=\int_{V/2}^{V}\frac{kT}{V}\,dV=kT\ln2 .
$$

Remove the wall and repeat. Heat from a single source has become work, again and again. The only thing we used was one answer to a yes-or-no question, which we call one **bit**.

So one bit is worth $kT\ln2$ of work. At room temperature this is $2.9\times10^{-21}\,\mathrm J$. It is a tiny amount, but the second law makes no exception for small thefts.

## Play the demon

In the experiment, the demon sorts molecules to one side, writes one bit for each, and lets the sorted gas expand for work. Try to win.

{{experiment:a-demon-at-the-door}}

You can win. It works as long as the demon has blank paper. Now take the paper away.

## The price of forgetting

In 1961 Rolf Landauer looked at the other end of the machine. The demon must remember what it saw. Its memory was blank, and now it is full of zeros and ones in random order. To run again, it must be blank.

Erasing means that two possible states, zero and one, become one state. That halves the number of ways. The number of ways for the whole world cannot shrink, so the surroundings must take up at least $k\ln2$ of entropy, which means heat of at least

$$
Q=kT\ln2\quad\text{per bit}.
$$

This is exactly what the demon gained. Charles Bennett put the pieces together in 1982. The measurement itself can be free. **The demon pays when it forgets.**

A blank notebook is therefore like a compressed gas. It has low entropy, and you can use it once.

## Worked example: how close are our computers?

**Reason.** A computer that erases a bit must release at least $kT\ln2$. Real ones release more.

**Estimate.** One gigabyte is $8\times10^9$ bits, and a bit costs about $3\times10^{-21}\,\mathrm J$. The total must be very small.

**Calculate.** At $300\,\mathrm K$ the limit is $8\times10^9\times2.87\times10^{-21}=2.3\times10^{-11}\,\mathrm J$. That would not lift a grain of dust by a hair.

**Test.** Is the limit real? In 2012, physicists used laser light to hold one tiny bead in water in a trap with two wells, which is a memory for one bit. They erased it slowly and measured the heat. The [average heat settled at the Landauer limit](https://ar5iv.labs.arxiv.org/html/1503.06537) and did not go below it. A fast erasure costs more, just as a [fast compression](reversibility-and-entropy-balances.html) does.

## Is the case closed?

Most physicists accept this answer. Some philosophers of physics do not find it complete. They [argue that Landauer's principle assumes the second law](https://plato.stanford.edu/archives/spr2013/entries/information-entropy/), so it cannot be used to prove it. That is a fair objection to the logic. It does not give anybody a working demon.

Notice how the question changed. It began with a door, moved to measurement, and ended with memory. Each answer was reasonable, and each was found to be incomplete when somebody asked what the machine must do *next time*. Cycles tell the truth. Any device that seems to beat the second law should be asked to return to its starting point.

## What it means for entropy

You may have heard that entropy is disorder, or that it is ignorance. The demon shows how the second meaning becomes physical. The entropy of the gas depends on what the demon knows, because the demon can use what it knows. But knowledge has to be stored in some object, and that object has entropy too. Count both, and the second law holds.

This is why the formula $-\sum p\ln p$ from [Playing with probability](playing-with-probability.html) appears both in the theory of heat and in the theory of messages.

## What to watch for

- Look for the memory whenever a device sorts without paying. It may be a computer, a gradient of salt, or a supply of a chemical fuel.
- Real [separations](lost-work-and-separation.html) must pay the work of unmixing for the same reason. Each kind of molecule must be told apart from the other.
- A membrane that lets only one gas through sorts without a memory. It does not break the second law, because it only allows flow down a gradient. It makes no decision.

## Test your intuition

Answer each question in words before opening the reply.

**A demon makes a wrong decision half of the time. What is its gain?**

<details><summary>Compare your reasoning</summary>

Zero. Half right is what blind chance gives. Its notes contain no information about the gas, although they still fill the memory.

</details>

**The demon compresses its notes before erasing them. Can it win?**

<details><summary>Compare your reasoning</summary>

If the molecules arrive evenly from both sides, the notes are random and cannot be compressed. If they do not arrive evenly, the notes can be shortened, but then the gas was already partly sorted and the gain is smaller by the same amount.

</details>

**Your room becomes tidy when you clean it. Did you beat the second law?**

<details><summary>Compare your reasoning</summary>

No. You ate, and you turned food and oxygen into heat and carbon dioxide. That created far more entropy than the tidying removed.

</details>

[Previous: A spring made of disorder](rubber-bands-and-entropy.html)

[Next: Light as a gas](light-as-a-gas.html)
