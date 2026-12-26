<!-- Thinking like a researcher | Guess, predict, measure, explain, and then try to break your own explanation. -->
You push a button on an instrument, and it gives you a column of numbers. What do they mean?

The numbers do not say. A person who has no expectation can only store them. A person who expected something can be pleased, or puzzled, and being puzzled is where most discoveries begin. This book wants to give you expectations about heat, matter, and energy. This first article shows what to do with them.

## The loop

1. **Guess.** What should happen, and why? Think of molecules: how much room do they have, what attracts them, how many ways are there?
2. **Predict.** Turn the guess into a number or a direction before you look. "It goes up" is a prediction. "It changes" is not.
3. **Look.** Run the experiment or open the data.
4. **Build.** Write down the smallest model that has your cause in it and nothing else.
5. **Attack.** Ask what else could give the same picture. Find the measurement on which the two explanations disagree, and make it.

Most courses stop at step 4. The last step separates a story that happens to fit from one that you can trust.

## A sealed box

Let us try the loop on something small. A sealed sample stores heat. You may measure its heat capacity at any temperature, but every measurement costs money, and hot measurements cost more.

You do know something about matter. Energy at the molecular scale comes in steps, and $kT$ is the pocket money that the surroundings offer each molecule. When $kT$ is much smaller than the first step, nobody can afford it, and heating does nothing. So you guess that the heat capacity is almost zero when cold and rises when $kT$ becomes comparable with the step.

You measure up to $90\,\mathrm K$, and it is so. The curve rises exactly as you expected. Are you done?

Three samples would all do this:

- **A, a switch.** Each molecule has two positions, low and high.
- **B, a ladder.** Each molecule has many equal steps, like a vibrating bond.
- **C, a crowded landing.** There is one low position and there are three high ones.

Which one is in the box?

{{experiment:two-stories-one-curve}}

With the cold data, A and B fit equally well. Look at why. A cold molecule almost never reaches the second rung of the ladder, so it cannot know whether a second rung exists. **The data are not wrong. They were taken where the two explanations agree.**

Now use the explanations to choose the next measurement. When it is hot, a switch becomes half up and half down and then has nothing more to store, so its heat capacity falls again. A ladder never runs out of rungs, so its heat capacity levels off at $k$. One hot measurement is worth more than a hundred additional cold ones.

<details class="scientific-extension">
<summary>Mathematics: why the cold curves agree</summary>

Let $x=\theta/T$, where $k\theta$ is the step. The heat capacity per molecule is

$$
\frac{C_A}{k}=\frac{x^2e^{x}}{(e^{x}+1)^2},\qquad
\frac{C_B}{k}=\frac{x^2e^{x}}{(e^{x}-1)^2},\qquad
\frac{C_C}{k}=\frac{3x^2e^{x}}{(e^{x}+3)^2}.
$$

For large $x$ both A and B become $x^2e^{-x}$. Their ratio is $\tanh^2(x/2)$, which differs from one by less than $2\%$ when $x>5.3$. Story C becomes $3x^2e^{-x}$. The factor $3$ looks like a different $\theta$ over a narrow range, but not over a wide one.

</details>

## Four ways to be wrong

When a model and the data disagree, the word "wrong" is too blunt. Ask which of these it is:

| What happened | How it looks | What to do |
|---|---|---|
| Something is **missing** | The model works in one region and drifts away in another | Ask what is special about the region where it fails |
| The **hypothesis** is wrong | No value of the constants gives the right shape | Keep the data and drop the idea |
| The **measurement** is at fault | One point, or one series, disagrees with everything else | Repeat it, and look for the leak |
| **Right for the wrong reason** | Everything fits | Look for a rival that fits too, then find where they part |

The last row is the dangerous one, because nothing warns you. Here are cases from this book:

| The observation | A tempting explanation | What decided |
|---|---|---|
| Copper stores $3R$ per mole at room temperature | Every vibration always takes $kT$ | [Cold crystals](the-crystal-that-would-not-warm.html) |
| A stretched rubber band pulls back | Its bonds are stretched like a spring | [Warm it](rubber-bands-and-entropy.html) |
| A gas obeys the ideal-gas law near one temperature | Its molecules ignore each other | [Change the temperature](pairs-and-the-virial-expansion.html), and the two effects no longer cancel |
| Two large balls in a crowd of small ones stay together | They attract each other | [Take the small ones away](../workbooks/attraction-from-nothing.html) |
| Wien's formula described hot light well | It must be the law | [Measurements in the far infrared](light-as-a-gas.html) |

## How many knobs?

A model with many adjustable constants can bend itself through almost any data. If you turn two knobs to match two points, you have learned nothing yet. The next point is the first test.

So count before you celebrate. How many numbers did you put in, and how many came out right that you did not put in? A model without any adjustable constant that comes within $10\%$ is often better science than one with five constants that comes within $0.1\%$. For the design of a plant you may still want the second one. [Choosing a model](choosing-a-model.html) discusses that trade.

## Your notebook

Copy these lines and fill them in each time you open an experiment in this book. The first three come before you touch a control.

1. My guess, and the molecular reason for it:
2. My prediction, with a number or a direction:
3. What would make me give up this guess:
4. What I saw:
5. The simplest model that explains it, and what I left out:
6. Another explanation that would look the same:
7. The measurement on which they disagree:

Line 3 is the hardest and the most useful. If nothing could change your mind, then you do not have a hypothesis.

You will be wrong often. The people in this book were too. Max Planck [called the step that made him famous an act of desperation](https://physicsworld.com/a/max-planck-the-reluctant-revolutionary/). They wrote down what they expected, so they noticed when the world disagreed.

## Test your intuition

Answer each question in words before opening the reply.

**Your model passes through all twelve points. A friend’s model does too. What do you do?**

<details><summary>Compare your reasoning</summary>

Do not measure the same region more finely. Draw both models far outside the measured range and go where they are farthest apart.

</details>

**A fit to cold data gives a step of 420 K for a switch and 418 K for a ladder. Can you quote the step?**

<details><summary>Compare your reasoning</summary>

Yes, about 420 K. Both explanations agree on it, so this conclusion does not depend on which one is right. Knowing which conclusions survive the doubt is part of the result.

</details>

**A model fails at high pressure only. Is it useless?**

<details><summary>Compare your reasoning</summary>

No. It has told you where something new begins. Use it where it works, and look at high pressure for the missing piece.

</details>

[Next: Playing with probability](playing-with-probability.html)
