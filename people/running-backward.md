<!-- If motion can run backward | Boltzmann, Loschmidt, Zermelo, and the Ehrenfests argue about why eggs break and never mend. -->
## Two facts that seem to disagree

Film two billiard balls colliding and play the film backward. Nobody can tell. Film an egg breaking and play it backward, and everybody can. Yet the egg is made of molecules, and each of their collisions is as reversible as the billiard balls.

The people in this story saw that something needed explaining. Their argument lasted forty years and shaped the subject you are learning.

## 1872: a proof that proves too much

[Ludwig Boltzmann](ludwig-boltzmann.html) followed the collisions in a dilute gas and defined a quantity that can only decrease as the gas evolves. When it stops decreasing, the gas has Maxwell's distribution of speeds. It seemed that mechanics alone had produced the second law.

**Mechanics is reversible. Before reading on, say why that should make you suspicious.**

<details><summary>Compare your reasoning</summary>

If the laws make no distinction between forward and backward, no conclusion that follows from the laws alone can prefer one direction. A result that does prefer one must contain an extra assumption. Boltzmann had assumed that molecules about to collide have unrelated velocities. After a collision they do not. The direction of time entered there.

</details>

## 1876: reverse every velocity

[Josef Loschmidt](josef-loschmidt.html), Boltzmann's friend in Vienna, stated the objection plainly. Let a gas spread from a corner until it fills the box. Now reverse the velocity of every molecule. The gas must retrace its path and gather in the corner again. This motion obeys the laws of mechanics too. So the laws cannot forbid entropy to decrease.

**Is Loschmidt right?**

<details><summary>Compare your reasoning</summary>

Yes. The reversed motion is possible, and any theory that says otherwise is wrong. The useful question is different: how would you prepare that state? You would need to set the velocities of $10^{23}$ molecules in exactly the right way. If a few are slightly wrong, collisions spread the error and the gas stays spread out.

</details>

Boltzmann's first reply was that such states are extraordinarily improbable. His second reply, in the same year, 1877, was the argument that [opens this textbook](../concepts/counting-and-fluctuations.html). Count the arrangements. Almost all of them look spread out. A gas moves toward equilibrium because there is hardly anywhere else to go.

Loschmidt's objection was correct, and it made the theory better.

## 1896: wait long enough

Ernst Zermelo, an assistant to Max Planck, raised a second objection. A mechanical system in a closed box must eventually return as close as you like to its starting state. If the gas began in the corner, it will be there again.

**Is Zermelo right?**

<details><summary>Compare your reasoning</summary>

Yes again. Boltzmann answered by estimating the wait. For a cubic centimeter of gas, he found that the number of seconds has many trillions of digits. He compared this with a universe full of stars, each with planets as populated as Earth. The seconds lived by everyone there would make a number of fewer than fifty digits.

The second law never says that the return is impossible. It says that you should not wait for it.

</details>

## 1906: a dog and its fleas

[Tatiana Ehrenfest-Afanassjewa](tatiana-ehrenfest-afanassjewa.html) and Paul Ehrenfest wanted a model simple enough for everyone to follow the whole argument. Two dogs lie side by side, sharing $N$ numbered fleas. At each step a number is called at random, and that flea jumps to the other dog. The rule is the same in every direction.

**Dog A has 80 of 100 fleas. What is the chance that its next change is a loss? What if it has 50?**

<details><summary>Compare your reasoning</summary>

The flea called is on dog A with probability $80/100$. So dog A loses one with probability $0.8$ and gains one with probability $0.2$. At 50 the two are equal. No force pushes the fleas toward an even split. There are simply more fleas on the crowded side to be called.

</details>

**Dog A has 80 now, and the model has been running for a very long time. How many did it most likely have one step ago?**

<details><summary>Compare your reasoning</summary>

Most likely 79. This is the surprise. Read the film backward and it obeys the same statistics. A state as uneven as 80 is a rare peak, and on both sides of a peak the ground is lower. The number was probably smaller just before, and it will probably be smaller just after.

The model has no arrow of time. An arrow appears when someone starts it at 80. We break eggs that were made whole. The irreversibility we see comes from special beginnings.

</details>

Now for Zermelo. The state with all $N$ fleas on dog A has probability $2^{-N}$, so the average time between visits is $2^N$ steps.

| Fleas | Average steps between returns | At one step per second |
|---:|---:|---|
| 4 | 16 | 16 seconds |
| 10 | 1024 | 17 minutes |
| 20 | about $10^6$ | 12 days |
| 50 | about $10^{15}$ | 36 million years |
| 100 | about $10^{30}$ | $4\times10^{22}$ years |

The universe is about $1.4\times10^{10}$ years old. With four fleas the return is routine. With a hundred it will never be observed. No new law enters between the first line and the last.

You can play this game with six coins and a die. Start with every coin on the left, roll, and move the coin whose number comes up. Keep a record, and see how long it takes for all six to return. The average is 64 rolls.

## Watch it happen

The experiment below exchanges energy between two groups. It follows the same logic as the fleas. Start far from equilibrium, and then try a very small system.

{{experiment:isolated-entropy-trajectory}}

## What remained open

Boltzmann's counting explains why a gas prepared in the corner spreads. It does not explain why the world contained so many special beginnings in the first place. That question leads to the early universe and is still discussed.

Boltzmann died by suicide in 1906. It is often said that the opposition to his ideas drove him to it. Historians doubt this. His physical and mental health had been poor for years.

## Carry it further

1. Loschmidt and Zermelo were both right, and Boltzmann's theory survived. Explain in two sentences how this is possible.
2. A film shows 6 coins going from all left to an even split. Another shows 600. Which film could you safely say was not played backward?
3. Where in your own reasoning about a gas do you use the assumption that its past was special?
