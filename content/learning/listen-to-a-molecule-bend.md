---
{
  "title": "Listen to a molecule bend",
  "description": "Predict the speed of sound in carbon dioxide from the light that it absorbs.",
  "format": "workbook",
  "level": "intermediate",
  "audience": "shared",
  "topic": "Thermodynamics from one sum",
  "objectives": [
    "Add rotation and vibration to a heat capacity.",
    "Connect a heat capacity with the speed of sound."
  ],
  "prerequisites": [
    "Mean energy from a sum over levels.",
    "The adiabat of an ideal gas."
  ],
  "concepts": [
    "vibrational-states",
    "ideal-gas-heat-capacity"
  ],
  "labs": [
    "molecular-heat-capacity",
    "build-a-ladder"
  ],
  "checks": {
    "bend": [
      {
        "id": "theta-bend",
        "label": "Temperature of the bending step (K) · Absolute tolerance 2",
        "target": 959.7,
        "abs_tol": 2,
        "rel_tol": 0,
        "feedback": "Multiply 667 by 1.4388."
      },
      {
        "id": "c-bend",
        "label": "Heat capacity of one bending vibration / k · Absolute tolerance 0.005",
        "target": 0.45,
        "abs_tol": 0.005,
        "rel_tol": 0,
        "feedback": "Use x = 3.219 in the formula of the oscillator."
      }
    ],
    "sound": [
      {
        "id": "gamma",
        "label": "Ratio γ for carbon dioxide · Absolute tolerance 0.003",
        "target": 1.288,
        "abs_tol": 0.003,
        "rel_tol": 0,
        "feedback": "CV/R = 2.5 + 0.968, and CP is larger by R."
      },
      {
        "id": "speed",
        "label": "Speed of sound at 298.15 K (m/s) · Absolute tolerance 1",
        "target": 269.4,
        "abs_tol": 1,
        "rel_tol": 0,
        "feedback": "c is the root of γRT/M with M = 0.04401 kg/mol."
      }
    ]
  }
}
---

**A textbook gives you:** "$\gamma=1.67$ for monatomic, $1.40$ for diatomic gases", and a table for the others.

Behind the table are three kinds of ladders. You will put them into the sum and then test the result with your ears.

## [guess] Guess first

Newton calculated the speed of sound as if the temperature of the air stayed constant while a wave passes. At $20\,^\circ\mathrm C$ this gives $290\,\mathrm{m/s}$ where a clap and an echo give $343\,\mathrm{m/s}$. What did he overlook?

### Solution

A sound wave squeezes the air faster than heat can leave. The squeezed air warms up, as in the pump of the last but one stop. It pushes back harder than Newton thought, and the wave runs faster. Laplace found the correction: multiply $RT/M$ by $\gamma=C_P/C_V$ before taking the root,

$$
c=\sqrt{\gamma RT/M}.
$$

So sound measures $\gamma$. And $\gamma$ depends on what a molecule can do with energy.

## [list] What can a molecule do?

A molecule moves through space, it turns, and it vibrates. The energies add. What happens to the sum $Z$ when energies add, and what does it mean for $\ln Z$ and the heat capacity?

### Hint: Two dice

$\sum_{i,j}e^{-(a_i+b_j)}=\sum_ie^{-a_i}\sum_je^{-b_j}$.

### Solution

The sum becomes a product, and the logarithm turns it into a sum again. So every kind of motion adds its own share to the heat capacity. We may study each ladder alone.

## [turn] Turning

A linear molecule has the levels $k_B\theta_r\,J(J+1)$ with $2J+1$ states each. For carbon dioxide $\theta_r$ is about half a kelvin. The levels are very close compared with $k_BT$, so replace the sum by an integral. How large is the share of rotation in $C_V$?

### Hint: A friendly integral

With $u=J(J+1)$ you get $du=(2J+1)\,dJ$.

### Solution

$Z_{\rm rot}\propto\int_0^\infty e^{-u\theta_r/T}du=T/\theta_r$. A sum proportional to $T^1$ gives the energy $k_BT$ and the share $1\,k_B$.

The rule is general: a sum that grows as $T^p$ gives $C=p\,k_B$. For translation $p$ was $\tfrac32$. Together a stiff linear molecule has $C_V=2.5R$ and $\gamma=3.5/2.5=1.40$.

## [bend] Bending

A vibration has equal steps $k_B\theta$. Show that $Z=1/(1-e^{-x})$ with $x=\theta/T$ and that its share is

$$
\frac{C}{k_B}=\frac{x^2e^x}{(e^x-1)^2}.
$$

Carbon dioxide bends when it absorbs infrared light of $667\,\mathrm{cm^{-1}}$. Through the same light it keeps our planet warm. Find $\theta$ with $hc/k_B=1.4388\,\mathrm{cm\,K}$. How large is the share at $298.15\,\mathrm K$?

### Solution

The sum is a geometric series. The energy is $k_B\theta/(e^x-1)$, and its derivative is the formula.

$\theta=960\,\mathrm K$, $x=3.219$, and $C=0.450\,k_B$. The first step is three times $k_BT$, and still almost half of the full share is there.

## [sound] Predict the sound

The molecule can bend in two directions. Its two stretching vibrations have $1333$ and $2349\,\mathrm{cm^{-1}}$ and add only $0.067$ and $0.001$. Find $C_V/R$, $\gamma$, and the speed of sound. Compare with a molecule that cannot bend.

### Solution

$C_V/R=2.5+2(0.450)+0.067+0.001=3.468$, so $\gamma=4.468/3.468=1.288$ and $c=\sqrt{1.288\times8.314\times298.15/0.04401}=269.4\,\mathrm{m/s}$.

A stiff molecule would give $280.8\,\mathrm{m/s}$.

## [test] Listen

A reference equation of state, fitted to many accurate measurements, gives $269.4\,\mathrm{m/s}$ for carbon dioxide at low pressure, and $268.6$ at one atmosphere. What have you shown? Which part of the small difference at one atmosphere is not covered by your model?

### Solution

You used a color of infrared light and predicted a sound, with an error too small to see. A stiff molecule is off by $11\,\mathrm{m/s}$, so the difference is easy to hear in a pipe: it is nearly a semitone.

At one atmosphere the molecules feel each other a little. You will put that into the sum at a later stop.

## [close] Say it with everything closed

Explain why a molecule that bends makes sound slower. Then a harder question: at very high pitch the measured speed in carbon dioxide *rises* toward $280\,\mathrm{m/s}$. Why?

### Solution

A bending molecule takes some of the energy of the squeeze. The gas warms less, pushes back less, and the wave slows down.

A collision rarely sets a molecule bending. It takes many collisions. At very high pitch the squeeze is over before the bending has had its share. The molecule then acts as if it were stiff. The sum tells you what is reached in the end, and never how soon.

**What is still missing.** Heat goes into chances and work moves levels. Combine the two in a circle, and you have an engine.
