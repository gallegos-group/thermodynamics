---
{
  "title": "A question of your own",
  "description": "The last stop. Choose a question, build the answer from molecules, and let an AI try to break it.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Working with an AI",
  "objectives": [
    "Carry a question from a guess to a tested answer.",
    "Use an AI as a critic while the reasoning stays yours."
  ],
  "prerequisites": [
    "At least four earlier stops of the tour."
  ],
  "concepts": [
    "testing-an-ai",
    "the-research-loop",
    "external-potential"
  ],
  "labs": [],
  "checks": {
    "known": [
      {
        "id": "scale-height",
        "label": "Height at which the pressure falls to 1/e (km) · Absolute tolerance 0.1",
        "target": 7.45,
        "abs_tol": 0.1,
        "rel_tol": 0,
        "feedback": "H = RT/(Mg) with T = 255 K and M = 0.029 kg/mol."
      }
    ],
    "sample": [
      {
        "id": "everest-boiling",
        "label": "Boiling temperature on Mount Everest (°C) · Absolute tolerance 1.5",
        "target": 71,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "Use ln(P/P₀) = −(L/R)(1/T − 1/T₀) with P/P₀ = 0.333."
      }
    ]
  }
}
---

Until now, somebody else chose the question. Here you choose it. This is what engineers and researchers do all day, and it is the best test of whether the tour has worked.

Choose a question that you can answer with one page of thinking. If nothing comes to mind, take one of these.

- Why does food cook faster in a pressure cooker, and how much faster could it get?
- Why does a bicycle pump become warm? Is it the friction?
- Why do the tires of a car need more air in winter?
- How does sweat cool you, and why does it fail on a humid day?
- Why is it easier to separate alcohol from water at first than at the end?
- Could you cool a kitchen by leaving the refrigerator open?

This page works through one example, **boiling water on Mount Everest**, so that you can see what each step looks like. Do each step for your own question first. Then open the solution.

## [guess] Ask and guess

Write your question in one sentence. Write a guess with a number, and a reason with molecules. Say what would make you give up your guess.

### Solution

*The example.* At which temperature does water boil on the summit of Everest, at $8849\,\mathrm m$? Guess: about $80\,^\circ\mathrm C$. Reason: water boils when its molecules push out as hard as the air pushes in. Up there the air is thin, so less push is needed. I would give up my reason if water boiled at the same temperature in a vacuum chamber as on the table.

A good guess can be wrong. A bad guess cannot be wrong, such as "it will be lower".

## [known] Two forces and a known case

What wins, what loses, and what decides between them? Write down the smallest model that contains both sides. Then find one case that you know.

### Hint: The example

Why does all the air not lie on the ground? What fraction of the molecules has the energy to be at height $z$?

### Solution

*The example.* Gravity pulls each molecule down, and thermal motion spreads them out. The chance to be at height $z$ contains the energy $Mgz$, so $P=P_0e^{-Mgz/(RT)}$. This falls to $1/e$ at $H=RT/(Mg)=7.5\,\mathrm{km}$ for air at an average of $255\,\mathrm K$. Boiling is the same competition. Holding on to neighbors costs $L$, and escaping gives room, so $P_{\rm sat}$ rises as $e^{-L/(RT)}$.

The known cases are $100\,^\circ\mathrm C$ at sea level, and Denver at $1600\,\mathrm m$, where water boils near $95\,^\circ\mathrm C$.

## [hand] Decide what to hand over

List the steps that are left. Which can an AI do for you, and how will you check each one? Which do you keep?

### Solution

*The example.* The AI may write the program for a table of heights, and it may look for measured pressures on the summit together with sources. I check the program at sea level and at Denver, and I open the source. I keep the choice of the model, the average temperature of the air, and the judgment.

## [sample] Calculate and compare

Work out your number. For the example, take the measured pressure on the summit, about $0.337\,\mathrm{bar}$ against $1.013$ at sea level, and $L=40.7\,\mathrm{kJ/mol}$. What is the boiling temperature?

### Solution

*The example.* $\ln(0.337/1.013)=-1.10$, so $\frac1T=\frac1{373.15}+\frac{8.314\times1.10}{40\,700}=0.002905$ and $T=344\,\mathrm K=71\,^\circ\mathrm C$. Measurements on the summit lie close to this. Tea is poor up there, and an egg may never become hard.

Now predict the pressure also. The model gives $0.35\,\mathrm{bar}$ if the air has $288\,\mathrm K$ everywhere and $0.30\,\mathrm{bar}$ if it has $250\,\mathrm K$. The measured value lies between them.

## [doubt] Try to break it

Now give your answer to an AI and ask it to attack you. What is the best attack on the example?

### Hint: Right for the wrong reason

Which number did you choose so that everything fits?

### Solution

A brief could be:

> Here is my question, my model, and my result. Do not tell me whether it is right. Give me the strongest objection that a skeptical engineer would raise. Wait for my answer. Then raise the next one. After four objections, list the assumptions that I did not defend.

*The example.* The best attack: "Your average temperature of the air was chosen because it gives the measured pressure." That is fair. The model has the right form, but the air is not at one temperature, and summer and winter differ. So the temperature must come from weather balloons and not from the answer. A second attack: "Is it the *thin air* or the *missing oxygen* that makes water boil earlier?" Only the total push counts. In pure nitrogen at the same pressure nothing would change.

## [teach] Teach it

Change roles. The AI is a curious student who has not understood your topic, and you explain. It may only ask questions. Afterwards, read its list of the steps that you never justified, and repair one of them.

### Solution

You will find the text for this in [Teach it](../concepts/learning-with-an-ai.html#teach-it). Explaining shows you the places where you jump. If the AI says that everything was perfect, ask for the least clear sentence.

## [close] Close everything

Close the AI and this page. Write your answer on half a page: the question, the two sides that compete, one equation, one number with its test, and one thing that your model leaves out. Then change one condition and predict.

### Solution

*The example.* A pressure cooker holds twice the pressure of the air. The same line of reasoning gives $121\,^\circ\mathrm C$, and food cooks faster, because the reactions in it need rare fast molecules. The model leaves out that the heat of vaporization changes with temperature, which costs less than one degree here.

If you could write this half page without opening anything, you own it. Nobody can take it away, and no AI had to present it for you. Now read the notes that you made at the first stop, and see how your explanations have changed.
