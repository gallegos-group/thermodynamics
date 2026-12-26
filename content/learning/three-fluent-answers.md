---
{
  "title": "Three fluent answers",
  "description": "Three confident explanations of one experiment. Find out which one to trust, and why.",
  "format": "workbook",
  "level": "foundational",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Separate a right answer from a right reason.",
    "Use a changed situation to test an explanation."
  ],
  "prerequisites": [
    "Internal energy, work, and entropy of an ideal gas."
  ],
  "concepts": [
    "testing-an-ai",
    "reversibility-and-entropy-balances"
  ],
  "checks": {
    "first": [
      {
        "id": "reversible-temperature",
        "label": "Final temperature in a slow expansion against a piston (K) · Absolute tolerance 1",
        "target": 189,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "At constant entropy, T V^(2/3) stays constant for helium."
      }
    ],
    "second": [
      {
        "id": "entropy-gain",
        "label": "Entropy change of one mole (J/(mol K)) · Absolute tolerance 0.03",
        "target": 5.763,
        "abs_tol": 0.03,
        "rel_tol": 0,
        "feedback": "Each atom has twice the room at the same speed."
      }
    ],
    "next": [
      {
        "id": "argon-change",
        "label": "Temperature change of argon (K) · Absolute tolerance 0.1",
        "target": -2.18,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "The energy of attraction per mole is −a/v. Set the change of the total energy to zero."
      }
    ]
  }
}
---

**The question.** One mole of helium at $300\,\mathrm K$ fills half of a rigid, insulated box. The other half is empty. A wall between them is removed, and the helium fills the whole box. What is the final temperature?

The three answers below were written for this workbook in the confident style of an AI. They are not copied from one. Do the first part before you read them.

## [guess] Your own answer

Write down a temperature and one sentence with a reason.

### Solution

Keep it. You will need it in the last part, whatever it says. If you left it blank and wanted to see the answers first, notice that. It is the habit this workbook is about.

## [read] Read the three answers

> **Answer 1.** When a gas expands, it does work, and this work must come from its internal energy. Since the box is insulated, no heat can replace it. The process is therefore adiabatic, and for a monatomic gas $TV^{2/3}$ is constant. Doubling the volume gives $T=300/2^{2/3}=189\,\mathrm K$. The gas cools considerably, just as a spray can does.

> **Answer 2.** The temperature stays at $300\,\mathrm K$. The box is insulated, so $Q=0$. Since $dS=\delta Q/T$, the entropy cannot change either. With neither heat nor entropy exchanged, nothing can change the state of the gas except its volume, and the temperature remains constant.

> **Answer 3.** The temperature stays at $300\,\mathrm K$. The atoms fly into empty space and push on nothing that moves, so no work is done, and no heat enters. The energy is unchanged. In helium at low density nearly all of the energy is motion of the atoms, so they keep their speed, and the temperature stays the same. The entropy increases, because each atom has twice the room.

Which one sounds most convincing? Rank them before you calculate anything.

### Solution

There is no right ranking. Many readers like Answer 1, because it has a formula, a number, and an everyday example. These make a text sound reliable, and none of them is evidence. Remember your ranking.

## [first] Answer 1

The formula is correct and so is the arithmetic. Check the number. Then find the sentence that does not fit this box.

### Hint: Work on what?

What moves while the gas pushes on it?

### Solution

$300/2^{2/3}=189\,\mathrm K$ is right for a gas that slowly pushes a piston. The wrong sentence is the first one. A gas does work only if it pushes something that moves. The atoms here enter empty space, and no wall moves. The answer is a good answer to a different question.

## [second] Answer 2

It gives $300\,\mathrm K$. An answer key would mark it correct. Calculate the entropy change of the gas, then find what is wrong with the reason.

### Hint: Count the ways

How many more places does each atom have? By which factor does the number of arrangements of all atoms grow?

### Solution

Each atom has twice the room, so the number of arrangements grows by $2^{N}$ and $\Delta S=R\ln2=5.76\,\mathrm{J/(mol\,K)}$. The entropy does change, although $Q=0$. The relation $dS=\delta Q/T$ holds only for a reversible path, and this rush into a vacuum is as irreversible as it gets.

The answer even contradicts itself. If the entropy stayed constant while the volume doubled, the gas would have to cool to $189\,\mathrm K$, which is Answer 1. A wrong reason has led to a right number by luck.

## [next] The question that separates them

Now replace helium by argon at $10\,\mathrm{bar}$ and $300\,\mathrm K$. Its atoms attract each other a little. Apply the reasoning of Answers 2 and 3. Do they still agree? Then calculate the temperature change with the van der Waals energy, $U=\tfrac32RT-a/v$ per mole, with $a=0.1355\,\mathrm{Pa\,m^6/mol^2}$ and an initial molar volume of $2.49\times10^{-3}\,\mathrm{m^3/mol}$.

### Hint: Pulling apart

Atoms that attract each other move farther apart. What does this cost, and who pays?

### Solution

Answer 2 says that nothing changes, since again $Q=0$. Answer 3 says that the energy stays the same. But part of it is now energy of attraction, and pulling the atoms apart costs some of it. The atoms pay with their speed, so the gas cools slightly:

$$
\Delta T=-\frac{2a}{3R}\left(\frac1{v_1}-\frac1{2v_1}\right)=-\frac{2(0.1355)}{3(8.314)}\,\frac{1}{2(2.49\times10^{-3})}=-2.2\,\mathrm K .
$$

Argon and most other gases do this at room temperature. **A good reason keeps working when the question changes. A lucky one does not.** You do not need the answer key to find out which one you have. You need the next question.

## [question] Learn to ask

Suppose an AI had given you Answer 2. Write two questions that would have uncovered the wrong reason without telling the AI what is wrong.

### Solution

For example:

- "Calculate the entropy change of the gas by counting how much room each atom has. Does it agree with your explanation?"
- "Give me a gas for which this temperature would change, and explain why it does."

"Are you sure?" is weaker. It gives the AI no new information, and it may change a right answer as readily as a wrong one.

You can try it. Give an AI the original question, ask for a reason, and then ask about argon. Judge the reasoning and not the number. If everything is right, say exactly how you know.

## [close] Close everything

Close this page. In five sentences, explain to a friend why helium does not cool here, and why it does cool when it pushes a piston. Then predict: the wall does not vanish, but only a small hole opens, and the gas streams slowly into the empty half. Is the final temperature different?

### Hint: Draw the boundary

Put the boundary around the whole box. What crosses it?

### Solution

Nothing crosses the boundary of the box, so the final energy and the final temperature are the same, $300\,\mathrm K$, once everything has settled and the two halves have come to equal temperature. On the way, the gas that remains in the first half does cool, because it pushes the gas in front of it through the hole. The other half becomes warmer. The average is what is fixed.

Now read your answer from the first part. If your number was wrong, find the sentence in your reason that misled you. If your number was right, check whether your reason would have survived argon.
