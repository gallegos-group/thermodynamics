import { binomial, equilibrium, logChoose } from "./models.js";
import { bathChange, binaryEntropy, entropy, finiteBathGaussianVariance, population, reversalLog, schottkyPeak, scientificFromLog, slope, spectrum, twoState } from "./thermal-models.js";
import { chart, colors, controls, indexed, number, percent, range, select, setValue, stats, systems, table } from "./ui.js";

const { crimson, blue, gold } = colors;
const span = (min, max, count = 100) => Array.from({ length: count + 1 }, (_, i) => min + (max - min) * i / count);
const line = (xs, f, color, dash = false) => ({ points: xs.map(x => [x, f(x)]), color, dash });
const dots = (points, color = crimson) => ({ points, style: "points", color });
const bars = (values, color = blue) => ({ points: indexed(values), style: "bars", color });
const mark = (value, color = crimson, axis = "x") => ({ value, color, axis });
const options = values => values.map(value => [value, value]);
const reducedTemperature = b => b === 0 ? "diverges: +∞ / −∞" : number(1 / b);
const xRange = (name, label, value) => range(name, label, 0.01, 0.99, value, 0.01);
const formatRows = rows => rows.map(row => row.map(value => typeof value === "number" ? number(value) : value));
const curve = (series, domain, xLabel, yLabel, more = {}) => ({ series, domain, xLabel, yLabel, ...more });

export function makeLab(root, specification) {
  const { fields, plots, prompt, evaluate, headings, presets = [], configure } = specification;
  root.innerHTML = '<p class="prediction"><strong>Predict.</strong> ' + prompt + '</p>'
    + controls(fields + presets.map((item, i) => '<button type="button" data-preset="' + i + '">' + item[0] + '</button>').join(""))
    + '<div class="state-systems"></div><div class="experiment-stats"></div><p class="interpretation"></p>'
    + plots.map(() => "<figure></figure>").join("") + '<div class="thermal-data"></div>';
  const form = root.querySelector("form");
  const figures = [...root.querySelectorAll("figure")];
  const charts = plots.map(([title, description, draw = chart], i) => draw(figures[i], title, description));
  const report = table(root.querySelector(".thermal-data"), "Numerical plot data", headings);
  const inputs = [...form.elements].filter(input => input.name);
  const precisePresets = new Map();
  const read = () => Object.fromEntries(inputs.map(input =>
    [input.name, input.type === "select-one" ? input.value : precisePresets.get(input) ?? input.valueAsNumber]));
  const update = event => {
    configure?.(form.elements, event?.target?.name);
    const values = read();
    for (const input of inputs) {
      if (input.type === "range") setValue(root, input, number(values[input.name]));
    }
    const result = evaluate(values);
    if (result.activeControls) {
      for (const input of inputs) input.closest("label").hidden = !result.activeControls.includes(input.name);
    }
    stats(root.querySelector(".experiment-stats"), result.stats.map(([label, value]) =>
      [label, typeof value === "number" ? number(value) : value]));
    systems(root.querySelector(".state-systems"), result.systems || []);
    root.querySelector(".interpretation").textContent = result.note || "";
    result.plots.forEach((data, i) => charts[i](data));
    report(() => formatRows(result.rows));
  };
  form.addEventListener("input", event => {
    precisePresets.delete(event.target);
    update(event);
  });
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("reset", () => {
    precisePresets.clear();
    requestAnimationFrame(update);
  });
  for (const button of form.querySelectorAll("[data-preset]")) {
    button.addEventListener("click", () => {
      const [, operation] = presets[Number(button.dataset.preset)];
      const values = typeof operation === "function" ? operation(read()) : operation;
      for (const [name, value] of Object.entries(values)) {
        const input = form.elements[name];
        input.value = value;
        // Range controls can round programmatic values on assignment, even with step="any".
        if (input.type === "range" && input.step === "any") precisePresets.set(input, value);
      }
      update();
    });
  }
  update();
}

function sampleSystem(x, title, color) {
  return { title: title + " (illustrative)", color, state: Uint8Array.from({ length: 20 },
    (_, i) => i < Math.round(20 * x)) };
}

const labs = {
  "logarithmic-multiplicity": {
    fields: range("n", "Number of independent binary units", 1, 1000, 100),
    prompt: "Which curve grows at a constant rate when one unit is added?",
    plots: [["Independent normalization", "Crimson shows the count divided by its maximum. Dashed blue shows the logarithm divided by its own maximum."]],
    headings: ["Units", "Normalized count", "Normalized log count"],
    evaluate({ n }) {
      const xs = span(0, n, n);
      const count = m => Math.exp((m - n) * Math.LN2);
      const log = m => m / n;
      return { stats: [["Total configurations 2^N", scientificFromLog(n * Math.LN2)], ["ln Ω (dimensionless)", n * Math.LN2], ["At N = 0", "Ω = 1, ln Ω = 0"]],
        plots: [curve([line(xs, count, crimson), line(xs, log, blue, true)], [0,n], "Independent units", "Fraction of own maximum")],
        rows: xs.map(x => [x,count(x),log(x)]) };
    }
  },
  "entropy-probability-ratio": {
    fields: range("delta", "Entropy difference ΔS / kB", -10, 10, 3, 0.1),
    prompt: "Which macrostate is favored if the entropy difference changes sign?",
    plots: [["Conditional probability", "The two bars sum to one conditional on the two selected macrostates."]],
    headings: ["Macrostate", "Conditional probability"],
    evaluate({ delta }) {
      const r = Math.exp(delta), second = population(-delta), first = population(delta);
      return { stats: [["Equilibrium ratio P(II) / P(I)", r], ["Conditional P(I)", percent(first)], ["Conditional P(II)", percent(second)]],
        note: (delta === 0 ? "The two macrostates are equally probable." : (delta < 0 ? "I" : "II") + " is favored.")
          + " This is an equilibrium ratio, not a kinetic rate.",
        plots: [curve([bars([first,second],crimson)], [-.5,1.5], "Macrostate index (0 = I, 1 = II)", "Probability mass", { xTicks: [0,1], yMax: 1 })],
        rows: [["I",first],["II",second]] };
    }
  },
  "finite-shell-entropy": {
    fields: select("n", "Number of units", options([4,20,100,1000]), 20)
      + range("target", "Target excitation fraction", 0, 1, 0.5, 0.001)
      + select("overlay", "Smooth approximation", [["show","Show"],["hide","Hide"]]),
    prompt: "Does the largest energy have the largest entropy? How does the central value change with size?",
    plots: [["Entropy per unit", "Crimson points are finite shell counts. Dashed blue is the optional leading extensive approximation."]],
    headings: ["n", "Actual fraction", "Exact S / (NkB)", "Smooth h(x)"],
    evaluate({ n, target, overlay }) {
      const k = Math.round(n * target), x = k / n, exact = logChoose(n,k);
      const points = span(0,n,n).map(j => [j/n,logChoose(n,j)/n]);
      const series = [dots(points)];
      if (overlay === "show") series.unshift(line(span(0,1),binaryEntropy,blue,true));
      return { stats: [["Excitations n",k],["Actual fraction",x],["Exact S / kB",exact],["Exact S / (NkB)",exact/n],["h(x)",binaryEntropy(x)],["Exact minus smooth per unit",exact/n-binaryEntropy(x)]],
        plots:[curve(series,[0,1],"Actual excitation fraction","S / (NkB)",{marks:[mark(x)],yMax:0.72})],
        rows:points.map(([f,s],j)=>[j,f,s,binaryEntropy(f)]) };
    }
  },
  "macroscopic-reversal": {
    fields: range("n","Even number of units per subsystem",2,1000,20,2),
    prompt: "How far does the logarithm of the equilibrium ratio fall when you double the size?",
    plots: [["Equilibrium probability ratio", "The vertical axis reports log₁₀ of extreme-to-mode probability."]],
    headings: ["Units per subsystem", "log₁₀ ratio"],
    evaluate({ n }) {
      const log = reversalLog(n);
      const values = span(2,1000,499);
      return { stats:[["Entropy difference ΔS / kB",-log],["Extreme / mode probability",scientificFromLog(log)],
        ["Absolute stationary extreme probability",scientificFromLog(-logChoose(2*n,n))]],
        note:"Neither probability is a recurrence time or the probability of a specified trajectory.",
        plots:[curve([line(values,m=>reversalLog(m)/Math.LN10,crimson)],[2,1000],"Units per subsystem","log₁₀ probability ratio",
          {yMin:reversalLog(1000)/Math.LN10-5,yMax:0,marks:[mark(n)]})],
        rows:[2,4,10,20,100,1000,n].filter((v,i,a)=>a.indexOf(v)===i).sort((a,b)=>a-b).map(m=>[m,reversalLog(m)/Math.LN10]) };
    }
  },
  "entropy-slope": {
    fields: xRange("x","Excitation fraction x",0.20),
    prompt: "At what population do small changes in energy stop increasing the entropy?",
    plots:[["Tangent to the entropy curve","Solid blue is h(x). Dashed crimson is the local tangent; a dot identifies the selected point."]],
    headings:["Excitation fraction","h(x)","β ε"],
    evaluate({x}) {
      const b=slope(x), h=binaryEntropy(x), xs=span(0,1);
      return { stats:[["h(x)",h],["Slope b = β ε",b],["Slope sign",b===0?"Zero":b>0?"Positive":"Negative"]],
        systems:[sampleSystem(x,"Upper-state population","system-a")],
        plots:[curve([line(xs,binaryEntropy,blue),line([0,1],v=>h+b*(v-x),crimson,true),dots([[x,h]])],
          [0,1],"Excitation fraction x","S / (NkB)",{yMax:.75})],
        rows:[.01,.25,.5,.75,.99,x].sort((a,b)=>a-b).map(v=>[v,binaryEntropy(v),slope(v)]) };
    }
  },
  "negative-temperature": {
    fields:xRange("x","Excitation fraction x",.75),
    prompt:"Where is the crossover between positive temperature and population inversion?",
    plots:[["Inverse-temperature ordering","The continuous b coordinate passes through zero. Temperature itself is singular there."]],
    headings:["Excitation fraction","b = β ε","kB T / ε"],
    evaluate({x}) {
      const b=slope(x);
      const values=[.01,.10,.25,.50,.75,.90,.99];
      return { stats:[["Inverse temperature b",b],["Reduced temperature kB T / ε",reducedTemperature(b)],
        ["Population",x>.5?"Inverted":x===.5?"Equal populations":"Lower level favored"],
        ["Endpoint limits","x → 0: 0⁺ · x → 1: 0⁻"]],
        note:"Smaller β is hotter in the energy-transfer ordering. Negative-temperature equilibrium requires a suitable bounded, internally equilibrating sector that is isolated from unbounded modes.",
        plots:[curve([line(span(.01,.99),slope,blue),dots([[x,b]])],[0,1],"Excitation fraction x","Reduced inverse temperature b",
          {yMin:-5,yMax:5,marks:[mark(0,gold,"y"),mark(.5,gold)]})],
        rows:values.map(v=>[v,slope(v),reducedTemperature(slope(v))]) };
    }
  },
  "thermal-contact": {
    fields:xRange("a","Excitation fraction in A",.2)+xRange("b","Excitation fraction in B",.8),
    presets:[["Positive A, negative B",{a:.2,b:.8}],["Equal temperatures",{a:.3,b:.3}]],
    prompt:"Which subsystem is predicted to gain energy, and how does the prediction change when the slopes are equal?",
    plots:[["Entropy slopes in contact","Common h(x) is solid gold. A’s tangent is dashed crimson; B’s tangent is dashed blue."]],
    headings:["Subsystem","Excitation fraction","b = β ε","kB T / ε"],
    evaluate({a,b}) {
      const sa=slope(a), sb=slope(b), difference=sa-sb;
      const tangent=(x,s,color)=>line([Math.max(0,x-.16),Math.min(1,x+.16)],v=>binaryEntropy(x)+s*(v-x),color,true);
      return { stats:[["A: b and reduced T",number(sa)+" · "+reducedTemperature(sa)],["B: b and reduced T",number(sb)+" · "+reducedTemperature(sb)],
        ["bA − bB",difference],["Favored energy transfer",difference===0?"No first-order preference":difference>0?"B → A":"A → B"],
        ["First-order ΔS / kB for +1 ε into A",difference]],
        note:"The first-order change compares the local slopes for identical gaps. This prediction is neither an exact finite-step change nor a rate. Microscopic exchanges can occur at equal slopes.",
        systems:[sampleSystem(a,"System A","system-a"),sampleSystem(b,"System B","system-b")],
        plots:[curve([line(span(0,1),binaryEntropy,gold),tangent(a,sa,crimson),tangent(b,sb,blue),
          dots([[a,binaryEntropy(a)]]),dots([[b,binaryEntropy(b)]],blue)],[0,1],"Excitation fraction x","S / (NkB)",{yMax:.8})],
        rows:[["A",a,sa,reducedTemperature(sa)],["B",b,sb,reducedTemperature(sb)]] };
    }
  },
  "finite-environment": {
    fields:select("a","Units in A",options([5,10,20,50]),10)+select("ratio","Environment-to-system size ratio",options([1,2,5,10,50,100,1000]))
      +range("target","Target excitation fraction",.05,.95,.4,.01)+select("overlay","Binomial comparison",[["show","Show"],["hide","Hide"]]),
    prompt:"Does the system fluctuate more or less as the environment grows at fixed excitation fraction?",
    plots:[["Population probability masses","Bars are exact finite-environment masses. Optional dots show the limiting binomial masses at the same actual fraction."]],
    headings:["Excitations in A","Exact mass","Limiting mass"],
    evaluate({a,ratio,target,overlay}) {
      a=Number(a);
      const b=a*Number(ratio), n=Math.round((a+b)*target), eq=equilibrium(a,b,n), limit=binomial(a,eq.fraction);
      const exact=limit.map((_,k)=>eq.mass[k-eq.min]??0);
      const tv=limit.reduce((sum,p,i)=>sum+Math.abs(p-exact[i]),0)/2;
      const limitingVariance = a * eq.fraction * (1 - eq.fraction);
      const gaussianVariance = finiteBathGaussianVariance(a, b, eq.fraction);
      const display=[bars(exact,blue)];
      if(overlay==="show") display.push(dots(indexed(limit)));
      return {stats:[["Environment units",b],["Total excitations",n],["Actual fraction",eq.fraction],["Mean energy / ε",eq.mean],
        ["Exact SD / ε",Math.sqrt(eq.variance)],["Limiting SD / ε",Math.sqrt(limitingVariance)],
        ["Exact variance / ε²", eq.variance],
        ["Gaussian variance / ε²", eq.variance > 0 ? gaussianVariance : "Unavailable at the endpoint"],
        ["Limiting variance / ε²", limitingVariance],
        ["Finite / limiting variance",limitingVariance > 0 ? b/(a+b-1) : "Undefined (both variances are zero)"],
        ["Total variation distance",tv]],
        note: eq.variance > 0
          ? "The Gaussian variance uses the smooth entropy curvature. A close variance comparison can coexist with a poor Gaussian fit to the discrete masses."
          : "Rounding gives a completely empty or full shell. The allocation is fixed and there is no interior Gaussian approximation.",
        plots:[curve(display,[-.5,a+.5],"Excitations in A","Probability mass",{xTicks:[0,Math.floor(a/2),a]})],
        rows:limit.map((p,k)=>[k,exact[k],p])};
    }
  },
  "reservoir-approximation": {
    fields:select("size","Environment units",options([20,40,100,200,400,1000,2000]),100)
      +range("x","Reference environment fraction",.25,.75,.35,.01)+range("d","Exchange half-width / ε",1,4,3),
    prompt:"At fixed exchange range, what happens to the nonlinear correction as the environment grows?",
    plots:[["Bath entropy versus energy transfer","Blue is the smooth entropy change. Dashed crimson is its tangent. Gold below shows their difference."],
      ["Nonlinear correction","The vertical scale is fixed across parameter settings to show the size of the correction."]],
    headings:["Energy into system / ε","Smooth ΔS / kB","Tangent","Correction"],
    evaluate({size,x,d}) {
      size=Number(size);
      const b=slope(x), xs=span(-d,d), change=t=>bathChange(size,x,t);
      const difference=t=>change(t)+b*t;
      return {stats:[["Reference slope b",b],["Smooth change at +d",change(d)],["Linear change at +d",-b*d],
        ["Correction at +d",difference(d)],["Largest |correction|",Math.max(-difference(-d),-difference(d))]],
        note:"The bath loses energy when the system gains it. Concavity keeps the smooth change at or below its tangent. The smooth model is not a discrete shell count.",
        plots:[curve([line(xs,change,blue),line(xs,t=>-b*t,crimson,true)],[-d,d],"Energy into system / ε","Bath ΔS / kB",{yMin:-8,yMax:8}),
          curve([line(xs,difference,gold)],[-d,d],"Energy into system / ε","Smooth minus tangent",{yMin:-4,yMax:0})],
        rows:span(-d,d,20).map(t=>[t,change(t),-b*t,difference(t)])};
    }
  },
  "canonical-degeneracy": {
    fields:range("b","Reduced inverse temperature b", -3,3,0,.05)+select("preset","Level degeneracies",[["varied","1, 3, 6, 4, 2"],["uniform","1, 1, 1, 1, 1"]]),
    prompt:"If all individual microstates are equally probable, must all five energy levels have the same probability?",
    plots:[["Energy-level probability","Bars sum to one across levels. The table shows the separate Boltzmann factor, normalized microstate probability, and level mass."]],
    headings:["Energy / ε","Degeneracy","Boltzmann factor","Per-microstate probability","Level mass"],
    evaluate({b,preset}) {
      const levels=[0,1,2,3,4], g=preset==="varied"?[1,3,6,4,2]:[1,1,1,1,1];
      const result=spectrum(levels,g,b);
      return {stats:[["Partition function Z",Math.exp(result.logZ)],["ln Z",result.logZ],["Mean energy / ε",result.mean],
        ...g.map((value,i)=>["Level "+i+" microstates","● ".repeat(value).trim() + " ("+value+")"])],
        note:b===0?"All microstates are equally probable. Level probabilities are proportional to degeneracy."
          : (b>0?"Lower":"Higher")+" energy has greater probability per microstate; degeneracy also contributes to each level’s mass.",
        plots:[curve([bars(result.masses,crimson)],[-.5,4.5],"Energy level / ε","Probability mass",{xTicks:levels,yMax:1})],
        rows:levels.map((level,i)=>[level,g[i],Math.exp(result.logFactors[i]),Math.exp(result.logFactors[i]-result.logZ),result.masses[i]])};
    }
  },
  "partition-derivatives": {
    fields:select("n","Number of units",options([1,20,100]),20)+range("b","Reduced inverse temperature b",-4,4,0,.05),
    prompt:"Does doubling N move the per-unit curves or only change the totals?",
    plots:[["Log partition function per unit","Blue is ln Z / N. The dashed crimson tangent has slope −x."],
      ["Mean energy per unit","Crimson shows x = U / (Nε)."],["Variance per unit","Gold shows σ² / (Nε²)."]],
    headings:["b","ln Z / N","x","Variance / (Nε²)"],
    evaluate({n,b}) {
      const {x,logZ,variance}=twoState(b), xs=span(-4,4);
      const lab=(key,color,yLabel,max)=>curve([line(xs,v=>twoState(v)[key],color),dots([[b,twoState(b)[key]]],color)],
        [-4,4],"Reduced inverse temperature b",yLabel,{yMax:max,marks:[mark(b)]});
      const top=lab("logZ",blue,"ln Z / N",4.2);
      top.series.push(line([Math.max(-4,b-1.2),Math.min(4,b+1.2)],v=>logZ-x*(v-b),crimson,true));
      return {stats:[["Total ln Z",n*logZ],["Total U / ε",n*x],["Total variance / ε²",n*variance],["Total SD / ε",Math.sqrt(n*variance)],
        ["Derivative d(ln Z/N)/db",-x],["Second derivative",variance]],
        note:"Differentiation in b gives reduced per-unit properties here. Differentiation of total ln Z in β gives dimensional total energy and variance.",
        plots:[top,lab("x",crimson,"U / (Nε)",1),lab("variance",gold,"Variance / (Nε²)",.26)],
        rows:span(-4,4,32).map(v=>{const item=twoState(v);return [v,item.logZ,item.x,item.variance];})};
    }
  },
  "schottky-peak": {
    fields:range("tau","Positive reduced temperature τ = kB T / ε",.03,3,.5,.00001),
    presets:[["Select the Schottky peak",{tau:schottkyPeak().tau.toFixed(5)}]],
    prompt:"Do the heat capacity and energy variance reach their largest values at the same temperature?",
    plots:[["Two-level thermal response","Dashed blue is mean excitation; dotted gold is reduced variance; solid crimson is reduced heat capacity. The gold vertical marker shows the heat-capacity peak."]],
    headings:["τ","Mean excitation","Variance / (Nε²)","CV / (NkB)"],
    evaluate({tau}) {
      const peak=schottkyPeak(), values=twoState(1/tau), xs=span(0,3,300);
      const quantity=(v,key)=> v===0?0:twoState(1/v)[key];
      return {stats:[["Mean excitation",values.x],["Variance / (Nε²)",values.variance],["Heat capacity / (NkB)",values.capacity],
        ["Peak τ",peak.tau],["Peak heat capacity",peak.capacity]],
        note:"The heat capacity is the variance multiplied by 1/τ² in these units. The variance approaches one quarter at high positive temperature, while heat capacity falls toward zero.",
        plots:[curve([line(xs,v=>quantity(v,"x"),blue,true),dots(span(0,3,90).map(v=>[v,quantity(v,"variance")]),gold),
          line(xs,v=>quantity(v,"capacity"),crimson),dots([[tau,values.capacity]])],
          [0,3],"Reduced temperature τ","Reduced value",{yMax:.55,marks:[mark(peak.tau,gold)]})],
        rows:[0,.1,peak.tau,1,2,3,tau].sort((a,b)=>a-b).map(v=>[v,quantity(v,"x"),quantity(v,"variance"),quantity(v,"capacity")])};
    }
  },
  "gibbs-entropy": {
    fields:[1,2,3,4].map(i=>range("w"+i,"Relative weight for state "+i,0,10,1)).join(""),
    presets:[["Uniform",{w1:1,w2:1,w3:1,w4:1}],["Certain state",{w1:1,w2:0,w3:0,w4:0}],["Equal two-state support",{w1:1,w2:1,w3:0,w4:0}]],
    prompt:"Why does changing the weights affect entropy even when four states remain available?",
    plots:[["Normalized probabilities","The four bars show probability mass by state. Input weights are relative."]],
    headings:["State","Relative weight","Probability"],
    evaluate({w1,w2,w3,w4}) {
      const weights=[w1,w2,w3,w4], total=weights.reduce((a,b)=>a+b,0);
      const p=weights.map(w=>total?w/total:0), s=entropy(p);
      return {stats:[["S / kB",total?s:"Undefined"],["Effective count exp(S/kB)",total?Math.exp(s):"Undefined"],
        ["Fraction of maximum entropy",total?percent(s/Math.log(4)):"Undefined"],
        ...p.map((v,i)=>["Probability of state "+(i+1),total?percent(v):"—"])],
        note:total?"A uniform distribution over the same four states gives the maximum entropy.":"Set at least one positive weight to define a probability distribution.",
        plots:[curve([{...bars(p,blue),points:p.map((v,i)=>[i+1,v])}],[.5,4.5],"Microstate","Probability mass",{xTicks:[1,2,3,4],yMax:1})],
        rows:weights.map((w,i)=>[i+1,w,total?p[i]:"—"])};
    }
  }
};

export function thermalLab(root, name) {
  makeLab(root, labs[name]);
}
