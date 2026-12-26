---
{
  "title": "Too good to be true",
  "description": "A workbook on a climate model that fits perfectly, and on why that is not enough.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Side trails",
  "objectives": [
    "Distinguish fitting from testing.",
    "Extend a model where it fails."
  ],
  "prerequisites": [
    "Radiation balance of a planet."
  ],
  "concepts": [
    "planetary-energy-balance"
  ],
  "labs": [
    "a-planet-in-balance"
  ],
  "checks": {
    "bare": [
      {
        "id": "mars",
        "label": "Mars without air (K) · Absolute tolerance 2",
        "target": 210,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "Use one quarter of the absorbed sunlight."
      }
    ],
    "layers": [
      {
        "id": "factor",
        "label": "Temperature ratio for one perfect layer · Absolute tolerance 0.005",
        "target": 1.189,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "The surface must send out twice the power."
      }
    ],
    "venus": [
      {
        "id": "number",
        "label": "Number of perfect layers for Venus · Absolute tolerance 4",
        "target": 110,
        "abs_tol": 4,
        "rel_tol": 0,
        "feedback": "Raise the temperature ratio to the fourth power."
      }
    ]
  }
}
---

A model of the Earth has one adjustable constant, the share of infrared light that the air catches. With $0.78$ it gives the observed $288\,\mathrm K$. A visitor is impressed. You should not be, yet.

## [bare] A test without a knob

Predict the temperature of Mars without an atmosphere. Sunlight there is $1361/1.52^2\,\mathrm{W/m^2}$, and a quarter of it is reflected.

### Solution

$589\times0.75/4=110\,\mathrm{W/m^2}$, so $T=210\,\mathrm K$. Mars has very thin air, and its surface is close to this value. This is a real test, because nothing was adjusted.

## [layers] One perfect layer

Let one layer of air catch all infrared light and send half up and half down. By which factor does the surface become warmer than without air?

### Hint: Follow the power

The layer must send the absorbed sunlight to space. It sends the same amount down. The surface receives both.

### Solution

The surface receives twice the power, so $T$ rises by $2^{1/4}=1.189$.

## [many] Two and more layers

Show that $n$ perfect layers give the factor $(n+1)^{1/4}$.

### Solution

The top layer sends the sunlight power $F$ up, and so $F$ down. The second layer receives $F$ from above. It must pass a net $F$ upward, so it sends $2F$ each way. Each layer adds one $F$. The surface under $n$ layers sends out $(n+1)F$.

## [venus] Repair the model

Without air Venus would be at $227\,\mathrm K$. The surface is at $737\,\mathrm K$. How many layers do you need?

### Solution

$(737/227)^4=111$, so $n\approx110$.

## [again] Too good again?

The repaired model now fits Venus exactly. You have again turned one knob to match one number. What could you measure on Venus that would test the idea of many layers?

### Solution

The model predicts more than one number. The top layer must be near $227\,\mathrm K$, although the surface is at $737\,\mathrm K$. Looking from space in the infrared, you should see the cold top and not the hot ground. The temperature should fall steadily with height. Probes and telescopes can check both.

## [rival] A rival

Somebody claims that Venus is hot only because its pressure is high, since compression heats a gas. The surface pressure is indeed about $90$ times ours. Is this a rival explanation? What decides?

### Solution

Compression heats a gas while it is being compressed. A gas that sits still at high pressure cools until its losses balance its gains, like a full gas cylinder in a storage room. Pressure alone supplies no energy. But the rival contains a true part. In air that rises and sinks, compression sets how steeply the temperature changes with height. The infrared layers decide where the top lies, and the mixing decides the climb from there to the ground. A good theory needs both.

## [earth] Back to the Earth

Name two things that the one-layer model of the Earth leaves out, and say for each whether it would make the surface warmer or colder.

### Solution

Rising air and evaporating water carry heat from the ground upward, which cools the surface. The air also absorbs some sunlight before it reaches the ground, which cools it too. More than one layer warms it. The constant $0.78$ hides the balance of all of these. That is why it fits, and why you should not read it as a property of any one gas.
