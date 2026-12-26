import { heatPump, separationWork } from "../assets/js/statistical/flow-models.js";
import { equilibriumMixture, reactions } from "../assets/js/statistical/reaction-models.js";
import { compressibility, fluidOf, makeModel } from "../assets/js/statistical/equation-models.js";

const near = (value, target, tolerance, message) => {
  if (!(Math.abs(value - target) <= tolerance)) throw new Error(`${message}: ${value} versus ${target}`);
};
const must = (condition, message) => { if (!condition) throw new Error(message); };
const RT = 8.314462618 * 298.15;

// Every brief of the CHME 303 design project has an answer, and at least one tempting choice that fails.
export function runCourseChecks() {
  // Salty groundwater: 3 g/L counted as table salt, at most a quarter of the product as brine.
  const osmotic = 2 * 3000 / 58.44 * RT / 1e5, recovery = 10000 / 12500;
  near(osmotic, 2.54, .01, "Osmotic pressure in bar");
  near(osmotic / (1 - recovery), 12.7, .1, "Least pressure of a single pump in bar");
  near(osmotic / 36 * Math.log(1 / (1 - recovery)) / recovery, .142, .002, "Least work in kWh per cubic meter");

  // Flue gas: the allowance of 40 kJ/mol lies above the least work, but not by a factor of ten.
  const least = separationWork({ x: .04, captured: .9, purity: .95, temperature: 313 }).work;
  near(least, 9.7, .1, "Least work of capture in kJ/mol");

  // House: 8 kW with 2.5 kW needs a heating factor of 3.2. No fluid manages it well at 55 °C, and all do at 35 °C.
  const factor = (fluid, hot) => heatPump({ fluid, cold: -10, hot, efficiency: .7 });
  for (const fluid of ["propane", "r134a"]) must(factor(fluid, 55).heating < 3.2, `${fluid} must fail with old radiators`);
  for (const fluid of ["ammonia", "propane", "r134a"]) must(factor(fluid, 35).heating > 4, `${fluid} must work with a new floor`);
  must(factor("ammonia", 55).outlet > 420, "Ammonia leaves the compressor very hot at 55 °C");

  // Ammonia: 80% of the equilibrium content must reach 20%.
  const { nu, feed } = reactions.ammonia;
  const content = (temperature, pressure) => .8 * equilibriumMixture(nu, feed, temperature, pressure).fractions.ammonia;
  must(content(673, 95) < .2 && content(673, 102) > .2, "At 673 K about 100 bar are needed");
  must(content(723, 200) > .2 && content(740, 200) < .2, "The window closes between 723 and 740 K");

  // Methane: an empty tank of 80 L works at high pressure and fails at 65 bar.
  const model = makeModel("peng-robinson", [fluidOf("methane")]);
  const density = pressure => pressure * 1e5 / RT / compressibility(model, 298.15, pressure) * .016043; // g/L
  const volume = pressure => 6000 / (density(pressure) - density(5));
  must(volume(65) > 125 && volume(200) < 45 && volume(250) < volume(200), "Volumes of an empty tank");
  near(6000 / (9.2 * 16.043), 40.7, .2, "Pore volume of the best sponge in liters");
  return { cases: 17 };
}
