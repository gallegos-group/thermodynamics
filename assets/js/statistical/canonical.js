import { binomial, seededRandom } from "./models.js";
import { CanonicalChain, twoState } from "./thermal-models.js";
import { playback, speedOptions } from "./playback.js";
import { chart, colors, indexed, integer, number, percent, range, select, setValue, stats, systems, table } from "./ui.js";

const windowSize = 480;

export function canonicalMonteCarlo(root) {
  root.innerHTML = `
    <p><strong>Predict.</strong> At positive, zero, and negative inverse temperature, which flips should the bath favor?</p>
    <form class="experiment-controls">
      <div class="experiment-fields">
        ${range("size", "Number of units", 10, 100, 20, 10)}
        ${range("beta", "Reduced inverse temperature b", -3, 3, 1, 0.05)}
        ${select("initial", "Initial microscopic configuration", [
          ["empty", "All unexcited"], ["full", "All excited"], ["equilibrium", "Independent equilibrium sample"]
        ])}
        ${select("speed", "Playback speed", speedOptions)}
        <label>Random seed<input type="number" name="seed" min="0" max="4294967295" step="1" value="2026"></label>
      </div>
      <div class="experiment-actions">
        <button type="button" name="play">Play</button>
        <button type="button" name="step">Single attempt</button>
        <button type="button" name="restart">Reset run</button>
        <button type="button" name="clear">Clear samples</button>
      </div>
    </form>
    <p>The implicit bath exchanges energy with the system. Attempted updates measure fictitious Monte Carlo time. Sampling includes lazy and rejected updates, and neighboring observations are correlated. Clear the samples after the initial transient to compare the histogram with equilibrium.</p>
    <div class="state-systems"></div><div class="experiment-stats canonical-instant"></div><p class="exchange-event"></p>
    <figure></figure><div class="canonical-trace"></div>
    <figure></figure><div class="experiment-stats canonical-sampling"></div><div class="canonical-histogram"></div>`;

  const get = selector => root.querySelector(selector);
  const form = get("form");
  const fields = form.elements;
  const [trajectory, histogram] = root.querySelectorAll("figure");
  const drawTrace = chart(trajectory, "Recent energy trajectory", "Solid crimson is the microscopic configuration’s energy. Dashed blue marks the canonical mean.");
  const drawMass = chart(histogram, "Excitation probability masses", "Blue bars are empirical frequencies. Crimson dots are exact binomial probabilities.");
  const traceTable = table(get(".canonical-trace"), "Recent canonical trajectory", ["Attempt", "Energy / ε"]);
  const massTable = table(get(".canonical-histogram"), "Sampled and exact canonical masses", ["Excitations", "Observations", "Empirical mass", "Exact mass"]);
  const trace = new Uint16Array(windowSize);
  let model, exact, counts, observations, traceLength, proposal;
  const pause = playback(root, fields, step, render);

  function clear() {
    observations = 0;
    counts.fill(0);
  }

  function reset() {
    pause();
    const size = fields.size.valueAsNumber;
    const b = fields.beta.valueAsNumber;
    const seed = fields.seed.validity.valid && fields.seed.value !== "" ? fields.seed.valueAsNumber : 2026;
    fields.seed.value = seed;
    model = new CanonicalChain(size, b, fields.initial.value, seededRandom(seed));
    const { x, variance } = twoState(b);
    exact = { x, mean: size*x, sd: Math.sqrt(size*variance), mass: binomial(size,x) };
    counts = new Float64Array(size+1);
    clear();
    trace[0] = model.count;
    traceLength = 1;
    proposal = undefined;
    for (const field of [fields.size, fields.beta]) setValue(root, field, number(field.valueAsNumber));
    render();
  }

  function step() {
    proposal = model.step();
    counts[model.count]++;
    observations++;
    trace[model.attempts % windowSize] = model.count;
    traceLength = Math.min(traceLength + 1, windowSize);
  }

  function render(batch = 0) {
    const { attempts, proposals, acceptances, state, count } = model;
    const size = state.length;
    const first = attempts - traceLength + 1;
    const last = Math.max(first+10,attempts);
    const observationsText = observations ? integer(observations) : "0";
    const tracePoints = Array.from({length: traceLength}, (_,i) => [first+i,trace[(first+i)%windowSize]]);
    systems(get(".state-systems"), [{ title: "Canonical system", state, color: "system-a" }]);
    stats(get(".canonical-instant"), [
      ["Attempted updates",integer(attempts)],["Instantaneous energy / ε",count],
      ["Actual flip proposals",integer(proposals)],["Accepted flips",integer(acceptances)],
      ["Accepted / attempted",attempts?percent(acceptances/attempts):"—"],
      ["Accepted / proposed",proposals?percent(acceptances/proposals):"—"]
    ]);
    const move = proposal === undefined ? "Ready to attempt an update." : proposal === null
      ? "Lazy update. No flip proposed."
      : "Unit " + (proposal.site+1) + ": proposed ΔE / ε = " + proposal.change
        + ", acceptance probability " + number(proposal.probability) + " · " + (proposal.accepted?"accepted.":"rejected.");
    get(".exchange-event").textContent = (batch>1?"Last of "+batch+" attempts: ":"") + move;
    drawTrace({series:[{points:tracePoints,color:colors.crimson}],domain:[first,last],
      xTicks:[first,Math.round((first+last)/2),last],yMax:size,xLabel:"Attempted updates",yLabel:"System energy / ε",
      marks:[{axis:"y",value:exact.mean,color:colors.blue}]});
    traceTable(()=>tracePoints.map(([t,n])=>[integer(t),n]));
    const masses = Array.from(counts, value => observations ? value/observations : 0);
    const mean = masses.reduce((sum,p,n)=>sum+n*p,0);
    const variance = masses.reduce((sum,p,n)=>sum+(n-mean)**2*p,0);
    drawMass({series:[{points:indexed(masses),style:"bars",color:colors.blue},{points:indexed(exact.mass),style:"points",color:colors.crimson}],
      domain:[-.5,size+.5],xTicks:[0,size/2,size],xLabel:"Excitations",yLabel:"Probability mass"});
    massTable(()=>masses.map((p,n)=>[n,integer(counts[n]),observations?number(p):"—",number(exact.mass[n])]));
    stats(get(".canonical-sampling"),[
      ["Recorded observations",observationsText],["Exact excited probability",number(exact.x)],
      ["Exact mean E / ε",number(exact.mean)],["Exact SD / ε",number(exact.sd)],
      ["Empirical mean E / ε",observations?number(mean):"—"],["Empirical SD / ε",observations?number(Math.sqrt(variance)):"—"]
    ]);
  }

  form.addEventListener("submit",event=>event.preventDefault());
  form.addEventListener("input",event=>{ if(event.target.type==="range") reset(); });
  fields.initial.addEventListener("change",reset);
  fields.seed.addEventListener("change",reset);
  fields.restart.addEventListener("click",reset);
  fields.clear.addEventListener("click",()=>{clear();render();});
  reset();
}
