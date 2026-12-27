---
{
  "title": "Divide the solvent",
  "description": "Design problem: take acetic acid out of a stream of water with little solvent, few contacts, and no unpleasant surprise at the end.",
  "format": "investigation",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Freezing and dissolving",
  "objectives": [
    "Choose an amount of solvent and a number of contacts for a given recovery.",
    "Check a design against measured compositions of both liquids."
  ],
  "prerequisites": [
    "The partition coefficient and counter-current contacts."
  ],
  "concepts": [
    "partition-coefficient",
    "counter-current-extraction"
  ],
  "labs": [
    "share-the-solvent"
  ],
  "checks": {
    "once": [
      {
        "id": "one-wash",
        "label": "Solvent for a single wash (t/h) · Absolute tolerance 0.6",
        "target": 32.7,
        "abs_tol": 0.6,
        "rel_tol": 0,
        "feedback": "The part 1/(1 + E) must be 0.02."
      }
    ],
    "design": [
      {
        "id": "contacts",
        "label": "Contacts in opposite directions for 1.33 t/h of solvent · Absolute tolerance 0.4",
        "target": 5,
        "abs_tol": 0.4,
        "rel_tol": 0,
        "feedback": "Here E = 2. Find the smallest whole N with (E − 1)/(E^(N+1) − 1) ≤ 0.02."
      }
    ],
    "surprise": [
      {
        "id": "lost",
        "label": "Ketone that leaves with the water (kg/h) · Absolute tolerance 1.5",
        "target": 14.2,
        "abs_tol": 1.5,
        "rel_tol": 0,
        "feedback": "The clean water holds hardly any acid, so use the first row of the measurements."
      }
    ]
  }
}
---

A plant sends out $1\,\mathrm{t}$ of water every hour with $5\%$ acetic acid. The acid is worth something, and the river does not want it. You may use the ketone from the article as a solvent. Recover 98% of the acid.

For acid in small amounts the ketone holds $1.5$ times the concentration of the water (by mass). Use $K=1.5$, and treat both streams as constant at first.

## [guess] How much solvent?

Guess the solvent for one single wash, and for a clever arrangement. Is the ratio between the two nearer to 2, to 5, or to 20?

{{notebook:guess|My two numbers}}

### Solution

Keep your numbers. The next two parts answer the question.

## [once] One wash

Everything is mixed in one tank and then settles. How much ketone do you need?

### Solution

$1/(1+E)=0.02$ gives $E=49$, so $S=49/1.5=32.7$. You need almost 33 tonnes of ketone every hour to clean one tonne of water.

## [design] Opposite directions

Now let the streams meet in opposite directions. Find the number of contacts for $0.8$, $1.0$, $1.33$, and $2.0\,\mathrm{t/h}$ of ketone. What is the smallest amount that could ever work?

{{experiment:share-the-solvent}}

### Hint: Solve for N

From the formula, $E^{N+1}=1+(E-1)/0.02$. Take the logarithm, and round up.

### Solution

| Ketone (t/h) | $E$ | Contacts |
|---:|---:|---:|
| $0.8$ | $1.2$ | $13$ |
| $1.0$ | $1.5$ | $8$ |
| $1.33$ | $2.0$ | $5$ |
| $2.0$ | $3.0$ | $4$ |

Below $0.98/1.5=0.65\,\mathrm{t/h}$ not even an endless machine can do it. Between 1 and 1.33 tonnes is a reasonable place. Compare with 33 tonnes for a single wash. The ratio is about 25.

## [energy] Was it worth it?

The acid must still be separated from the ketone. Suppose that you evaporate the ketone, at $0.4\,\mathrm{MJ/kg}$. The other choice was to evaporate the water directly, at $2.3\,\mathrm{MJ/kg}$. Compare the heat for each kilogram of acid, with $1.33\,\mathrm{t/h}$ of ketone.

### Solution

You recover $49\,\mathrm{kg/h}$. The ketone needs $1330\times0.4/49=11\,\mathrm{MJ}$ for each kilogram of acid. The water would need $950\times2.3/49=45\,\mathrm{MJ}$. So extraction saves three quarters of the heat. The reason is not that extraction is free. It moves the acid into a liquid that is easier to boil off.

## [surprise] An unpleasant surprise

We treated the ketone as if it never entered the water. Look at the measured compositions, with mass fractions in percent.

| Acid in ketone | Ketone in ketone | Acid in water | Ketone in water |
|---:|---:|---:|---:|
| $0$ | $98.3$ | $0$ | $1.5$ |
| $4.5$ | $93.3$ | $2.9$ | $3.6$ |
| $7.4$ | $90.2$ | $4.9$ | $4.7$ |

How much ketone leaves with the clean water every hour? Compare it with the amount of acid that you win. What do you add to the plant?

{{notebook:surprise|What I add to the plant}}

### Solution

About $950\,\mathrm{kg}$ of water leave, with $1.5$ kilograms of ketone for each $98.5$ kilograms of water. That is $14\,\mathrm{kg/h}$. You win 49 kilograms of acid, and you lose 14 kilograms of a solvent that costs more. You also send a new pollutant to the river.

So the plant needs a second small unit that strips the ketone from the water. The ketone boils near $106\,^\circ\mathrm C$, but [strangers that dislike water leave it easily](../concepts/boiling-a-mixture.html), and a little steam takes it out. Many real plants of this kind have such a unit. A design that forgets it looks better on paper.

## [attack] Which number do you trust least?

$K$ is not constant, the streams change their amounts, and each contact is never quite complete. Say in which direction each one moves your number of contacts. Then decide how many you build.

{{notebook:attack|What I build, and why}}

### Solution

- $K$ is $1.57$ at $3\%$ acid in the water and $1.52$ at $5\%$. So $1.5$ is a little careful.
- Some water goes into the ketone and some ketone into the water. The streams change by a few percent.
- Real contacts reach perhaps 70 to 90 percent of equilibrium. This is the largest effect. Five ideal contacts then need six or seven real ones.

Seven contacts with $1.33\,\mathrm{t/h}$ is a sound choice. If you can choose only one safety, add contacts and not solvent, because solvent costs heat every hour.

## [close] Close everything

Explain without formulas why opposite directions save so much solvent, and why no number of contacts can replace a missing amount of solvent.

### Solution

The solvent leaves where the water is richest, so it leaves full. It enters where the water is almost clean, so even the last trace finds an empty place. But full means full. If the solvent, even when it is full, can carry less than there is, the rest must stay.
