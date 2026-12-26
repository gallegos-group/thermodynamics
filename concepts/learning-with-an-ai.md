<!-- Learning with an AI | Let a machine do some of the work, and make sure that the understanding ends up in you. -->
An AI tells you that a gas expanding into a vacuum does not cool. You ask why, and it explains. The explanation sounds good, so you write it down. The next day a friend asks you, and you repeat it well.

Do you know it?

Your friend asks one more question: "Would it cool if the molecules attracted each other?" Now there are two kinds of people. One thinks of molecules pulling free from each other and has an answer. The other has to go back and ask.

## Three questions

You understand a statement in this book when you can answer three questions with everything closed.

1. **Why?** Tell the story with molecules. What has room, what attracts, how many ways are there?
2. **Show me.** Write the equation that says the same, and point to the term that carries the story.
3. **What if?** Change one thing and predict what happens.

You can repeat an answer to the first question without understanding it. You may even repeat the second. The third is hard to fake, because nobody told you which change would come.

There is nothing wrong with learning from an AI, just as there is nothing wrong with learning from a teacher or a book. What matters is where the understanding is when you are done.

## Why it is easy to fool yourself

In [a well-known study](https://pmc.ncbi.nlm.nih.gov/articles/PMC3062901), people rated how well they understood everyday devices. Then they had to write down, step by step, how the devices work, and rate themselves again. The ratings fell. The feeling of understanding had been there all along, and only the attempt to explain showed the gap.

A fluent explanation gives you this feeling at once. Two experiments show how much depends on what you do next.

- [Nearly a thousand high school students](https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html) practiced mathematics. Some could ask an AI anything. When it was taken away, they did 17 percent worse than students who had never had it. A second version with safeguards for learning mostly avoided the harm.
- [In a physics course at Harvard](https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/), an AI tutor led students through each problem one step at a time and worked from solutions that the teachers had prepared. These students learned more, in less time, than in an active class.

The studies differ in many ways, so do not compare their numbers. Together they suggest that an AI can stand in for your thinking or start it. You decide which.

## What to hand over

| Good work for an AI | Keep this for yourself |
|---|---|
| Write a small program for a model that you have described | The guess, before you ask |
| Draw the same result in five different ways | The choice of the model, and what it leaves out |
| Propose rival explanations | The test that decides between them |
| Play a skeptic, or a confused classmate | The explanation |
| Find your algebra mistake after you have tried | The decision that the answer is right |

The left side is work that you can check. The right side is what you came here for. An engineer signs for a result, and nobody can sign for something they cannot judge.

## Five moves

These moves are [the loop of a researcher](thinking-like-a-researcher.html#the-loop) with a helper in the room.

1. **Guess first.** Write your prediction and your reason before you open the AI. Afterwards you cannot tell what you would have thought.
2. **Brief it.** Describe the model as you would to a new colleague: the rules, the units, what to print. Ask it to list every choice that you left open.
3. **Test it.** Try a case whose answer you already know. Choose the case before you see the program.
4. **Question it.** Ask why, ask what would change, and ask what else could explain the result. Check at least one answer without the AI.
5. **Close it.** With the window closed, answer the three questions. Where you get stuck, you have found what to learn next.

The third and the fifth move are the ones that people skip.

## Try it: two programs

Units share quanta of energy. At each move, a unit chosen at random gives one quantum to another. You asked for a program, and so did a friend. Both programs run. Both keep the total energy. Predict the shape that they should draw, then compare them for a crowd of $50$.

{{experiment:compare-two-programs}}

The two pictures look the same, and both look like [the exponential that you expected](playing-with-probability.html#nobody-maximizes-anything). Many people would stop here. Looking right is not a test, because you cannot see a small error in a shape that you only know roughly.

So take a case that you can count by hand. Give three units two quanta. There are six arrangements:

$$
(2,0,0)\quad(0,2,0)\quad(0,0,2)\qquad(1,1,0)\quad(1,0,1)\quad(0,1,1).
$$

If all six are equally likely, a unit is empty in half of the cases. Set the experiment to three units with two quanta, let it run for many moves, and try both programs. One of them fails, and it fails every time.

Which one is it, and what did it get wrong? The workbook [Two programs, one histogram](../workbooks/two-programs-one-histogram.html) takes you through it. You will not need to be a good programmer. You need to know what the answer must be, and that is physics.

## Ask questions that make you think

| Instead of | Try |
|---|---|
| "Solve this." | "Here is my attempt. Tell me the first line that is wrong, and do not correct it." |
| "Explain entropy." | "I think entropy counts arrangements. Ask me questions until you find where my idea breaks." |
| "Is this right?" | "Give me the strongest argument that this is wrong." |
| "Write a program for this gas." | "Before you write it, list the choices that I have not made." |
| "Summarize this article." | "Give me a situation that the article does not mention, and let me predict it." |

An AI often agrees with the person who asks. If you write "I think the gas cools, right?", you have already suggested the answer. Ask in a neutral way, or ask for the opposite case as well.

### Teach it

The best use may be the reverse one. Copy this, fill in the topic, and be the teacher.

> You are a student who is curious but has not understood **[topic]**. I will explain it to you. Do not explain anything yourself and do not tell me whether I am right. After each of my answers, ask one short question about the step that is least clear. After six questions, list the steps that I never justified.

Then check that list yourself. The AI can be wrong about your explanation too.

## Three ways it can be wrong

- **The answer is wrong.** This is the easy case. A limit, a unit, or a known value will show it.
- **The answer is right and the reason is wrong.** It is the last row of [four ways to be wrong](thinking-like-a-researcher.html#four-ways-to-be-wrong), and an answer key does not catch it. Ask the "what if" question.
- **The answer is right for a different question.** Nitrogen at $300\,\mathrm K$ has a heat capacity of $\tfrac52R$ at constant volume and $\tfrac72R$ at constant pressure. Both numbers are right. Did you say which one you wanted?

An AI can also name a paper that does not exist, or one that does not say what it claims. Open the source and find the sentence.

## Keep a record

Add these lines to [your notebook](thinking-like-a-researcher.html#your-notebook) each time you work with an AI.

1. What I handed over, and why it was safe to do so:
2. The case with a known answer, and what came out:
3. A choice that the AI made and I had not noticed:
4. What I checked without it:
5. My explanation, written with everything closed:
6. A change I then predicted, and whether I was right:

If line 5 is empty, you have a result but you have not learned it yet.

Say openly what an AI did in work that you hand in, and follow the rules of your course and your company. Do not paste in data or messages that belong to somebody else. If you have no AI, or do not want to use one, you lose nothing here. Every activity here that uses an AI comes with a program or a text that can take its place, and a classmate makes an excellent skeptic.

## Practice

- [Two programs, one histogram](../workbooks/two-programs-one-histogram.html): two programs agree, and only one is right.
- [A program you can trust](../workbooks/a-program-you-can-trust.html): a program passes its tests and still misses real argon.
- [Three fluent answers](../workbooks/three-fluent-answers.html): a wrong answer, a right answer with a wrong reason, and a right one.

Four more wait in later parts of the book. Take them when you get there.

- [A simulation that remembers](../workbooks/a-simulation-that-remembers.html): hard spheres that have not forgotten where they started.
- [A diagram that looks right](../workbooks/a-diagram-that-looks-right.html): a boiling mixture with a mistake that no end point shows.
- [The pressure that went missing](../workbooks/the-pressure-that-went-missing.html): an ammonia yield that answers another question.
- [Room for one rod](../workbooks/room-for-one-rod.html): a consistent theory of the wrong particles.

## Test your intuition

Answer each question in words before opening the reply.

**A program conserves energy to the last digit. Does that show that it is correct?**

<details><summary>Compare your reasoning</summary>

No. Both programs above conserve energy. A test can only find the errors that would change its result. Conservation finds lost quanta and says nothing about how often each arrangement appears.

</details>

**You ask two different AIs, and they agree. How much does this tell you?**

<details><summary>Compare your reasoning</summary>

Less than it seems. They may have learned from the same texts and share the same mistake. Two thermometers from one faulty batch also agree. A count by hand, a limit, or a measurement is a more independent witness.

</details>

**You understood every line of an explanation while you read it. What is missing?**

<details><summary>Compare your reasoning</summary>

You followed a path that somebody else had chosen. You have not shown that you can find it. Close the page, start from the question, and see how far you get.

</details>

[Previous: Playing with probability](playing-with-probability.html)

[Next: Microscopic configurations and macroscopic predictability](counting-and-fluctuations.html)
