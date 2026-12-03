import { entropyDecomposition, ensembleComparison, finiteCorrections, threeSystemShell } from "./foundation-models.js";
import { equilibrium } from "./models.js";
import { slope } from "./thermal-models.js";
import { makeLab } from "./thermal-experiments.js";
import { colors, indexed, number, percent, range, select } from "./ui.js";

const { blue, crimson, gold } = colors;
const sizes = values => values.map(n => [n, n]);
const bars = (values, color) => ({ points: indexed(values), color, style: "bars" });
const line = (points, color, dash = false) => ({ points, color, dash });
const dot = (points, color) => ({ points, color, style: "points" });
const unavailable = "—";
const preparationNotes = {
  shell: "Uniform full-shell weights give the equilibrium allocation distribution and uniform probabilities within each allocation.",
  allocation: "The allocation is fixed. All microstates within it have equal probability, so the Gibbs entropy comes entirely from uncertainty within that allocation.",
  microstate: "One specified microstate fixes the allocation and every microscopic state within it. Both entropy contributions are zero.",
  representatives: "The representative-state preparation retains the same allocation probabilities as the full shell and removes uncertainty within each allocation."
};

const definitions = {
  "entropy-decomposition": {
    fields: select("size", "Units in each subsystem", sizes([4,6,8,12]), 6)
      + range("fraction", "Target total excitation fraction", 0, 1, .5, .05)
      + range("inspect", "Allocation slider from minimum to maximum", 0, 1, .5, .01)
      + select("preparation", "Microscopic preparation", [
        ["shell", "Uniform full shell"], ["allocation", "Uniform within selected allocation"],
        ["microstate", "One state in selected allocation"], ["representatives", "Shell allocation weights, one state per allocation"]
      ]),
    prompt: "Can two preparations assign identical allocation probabilities and have different Gibbs entropies?",
    plots: [
      ["Entropy contributions", "Bars 0 and 1 are macrostate and average conditional entropy. Bar 2 is their sum. Bar 3 is full-shell entropy."],
      ["Allocation distribution", "Bars show preparation probabilities. Dots show uniform full-shell allocation probabilities."]
    ],
    headings: ["nA", "Allocation probability", "Log multiplicity", "Conditional entropy / kB"],
    evaluate({ size, fraction, inspect, preparation }) {
      const a=Number(size), n=Math.round(2*a*fraction), shell=equilibrium(a,a,n);
      const k=shell.min+Math.round(inspect*(shell.max-shell.min));
      const e=entropyDecomposition(a,a,n,k,preparation);
      const measures=[e.macroEntropy,e.conditionalEntropy,e.gibbs,e.shellEntropy];
      return {
        stats:[["Actual total count",n],["Selected nA",k],["Instantaneous allocation entropy / kB",e.allocationEntropy],
          ["Macrostate entropy / kB",e.macroEntropy],["Mean conditional entropy / kB",e.conditionalEntropy],
          ["Ensemble Gibbs entropy / kB",e.gibbs],["Fixed shell entropy / kB",e.shellEntropy]],
        note:preparationNotes[preparation],
        plots:[
          {series:[bars(measures,crimson)],domain:[-.5,3.5],xTicks:[0,1,2,3],xLabel:"Entropy quantity (see key)",yLabel:"Entropy / kB"},
          {series:[{ ...bars(e.rows.map(row=>row.p),blue), points:e.rows.map(row=>[row.k,row.p]) },
            dot(indexed(shell.mass,shell.min),crimson)],domain:[-.5,a+.5],xLabel:"Excitations in A",yLabel:"Probability mass",
            xTicks:[0,a/2,a],marks:[{value:k,color:gold}]}
        ],
        rows:e.rows.map(row=>[row.k,row.p,row.logCount,row.conditional])
      };
    }
  },
  "three-system-contact": {
    fields: ["A","B","C"].map((name,i)=>select("n"+name,"Units in "+name,sizes([4,6,8,12]),[8,6,12][i])
      +range("x"+name,"Target excited fraction in "+name,0,1,[.25,.5,.75][i],.01)).join(""),
    presets:[["Equal positive β",{nA:8,nB:8,nC:12,xA:.25,xB:.25,xC:.25}],["Positive and negative β",{xA:.25,xB:.5,xC:.75}],
      ["Equal negative β",{nA:8,nB:8,nC:12,xA:.75,xB:.75,xC:.75}]],
    prompt: "If A and B and then B and C have equal equilibrium slopes, can A and C differ in slope?",
    plots:[["Prepared and equilibrium excitation fractions","Blue bars show the prepared fractions. Crimson dots show exact equilibrium mean fractions at the same total energy."]],
    headings:["nA","nB","nC","Exact joint equilibrium mass"],
    evaluate(fields) {
      const labels=["A","B","C"];
      const sizes=labels.map(name=>Number(fields["n"+name]));
      const counts=labels.map((name,i)=>Math.round(sizes[i]*fields["x"+name]));
      const fractions=counts.map((n,i)=>n/sizes[i]);
      const b=fractions.map(slope);
      const model=threeSystemShell(sizes,counts);
      const [a,,c]=counts;
      const [na,,nc]=sizes;
      const ratio=a<na&&c>0 ? (na-a)/(a+1)*c/(nc-c+1):null;
      const compare=(i,j)=>{
        if (b[i] === b[j]) {
          if (!Number.isFinite(b[i])) return "No transfer: both "+(counts[i]===0?"empty":"full");
          return "Equal finite slopes";
        }
        return b[i]<b[j] ? labels[i]+" → "+labels[j] : labels[j]+" → "+labels[i];
      };
      const fmt=value=>Number.isFinite(value)?number(value):value>0?"+∞":"−∞";
      return {
        stats:[["Total excitation count",model.total],["Equilibrium mean fraction",percent(model.fraction)],
          ...labels.map((name,i)=>[name+" actual fraction · βε",percent(fractions[i])+" · "+fmt(b[i])]),
          ["Smooth preference A and B",compare(0,1)],["Smooth preference B and C",compare(1,2)],
          ["Smooth preference A and C",compare(0,2)],["Exact C → A neighbor weight ratio",ratio??"Transfer unavailable"],
          ["Modal integer allocations",model.modes.map(row=>row.join(", ")).join(" / ")]],
        note:"Slopes at the endpoints are one-sided limits. The smooth prediction describes available infinitesimal transfers. A specific finite move has its own exact weight ratio and can be forbidden by the counts.",
        plots:[{series:[bars(fractions,blue),dot(indexed(sizes.map(()=>model.fraction)),crimson)],domain:[-.5,2.5],
          xTicks:[0,1,2],yMax:1,xLabel:"System index (0 = A, 1 = B, 2 = C)",yLabel:"Excitation fraction"}],
        rows:model.rows.map(({allocation,mass})=>[...allocation,mass])
      };
    }
  },
  "finite-size-scaling": {
    fields:select("size","Inspect number of units",sizes([10,20,50,100,200,500,1000]),100)
      +range("target","Target excitation fraction",.1,.9,.5,.01),
    prompt:"How much do the first two Stirling corrections change the prediction? Do fluctuations in energy and energy per unit follow the same scaling?",
    plots:[["Absolute error in the shell entropy","Blue solid uses the leading extensive term, crimson dashed includes the logarithmic term, and gold dots also include the 1/N term. Vertical axis is log₁₀ of the dimensionless absolute error."],
      ["Canonical standard deviation of energy","Crimson shows total energy in units of ε."],
      ["Canonical standard deviation of energy per unit","Blue shows energy per unit in units of ε."]],
    headings:["N","Actual fraction","Exact S / kB","Leading","Log corrected","Through 1/N","SD energy / ε","SD energy per unit / ε"],
    evaluate({size,target}) {
      size=Number(size);
      const chosen=finiteCorrections(size,Math.round(size*target));
      const ns=[10,20,50,100,200,500,1000];
      const rows=ns.map(n=>{
        const state=finiteCorrections(n,Math.round(n*target));
        const sd=Math.sqrt(n*target*(1-target));
        return [n,state.x,state.exact,state.leading,state.logCorrected,state.refined,sd,sd/n];
      });
      const errors=[3,4,5].map((index,j)=>rows.map(row=>[row[0],Math.log10(Math.max(1e-14,Math.abs(row[index]-row[2])))]));
      const plot=(series,yLabel,more={})=>({series,domain:[0,1000],xLabel:"Units N",yLabel,marks:[{value:size,color:"#5b6170"}],...more});
      return {
        stats:[["Actual shell fraction",chosen.x],["Exact S / kB",chosen.exact],["Leading extensive term",chosen.leading],
          ["Log corrected",chosen.logCorrected],["Through 1/N",chosen.refined],["Exact entropy per unit",chosen.exact/size]],
        note:"The shell entropy uses the rounded population; the canonical fluctuation curves use the unrounded target as p. The approximation improves for large sizes with both populations well occupied.",
        plots:[plot([line(errors[0],blue),line(errors[1],crimson,true),dot(errors[2],gold)],"log₁₀ absolute error",{yMin:-12,yMax:1}),
          plot([line(rows.map(row=>[row[0],row[6]]),crimson)],"SD(E) / ε"),
          plot([line(rows.map(row=>[row[0],row[7]]),blue)],"SD(E/N) / ε")],
        rows
      };
    }
  },
  "local-ensemble-equivalence": {
    fields:select("size","Total number of units",sizes([20,50,100,500,1000,5000]),50)
      +select("block","Fixed block size",sizes([2,5,10]),5)+range("target","Target excitation fraction",.1,.9,.4,.01),
    prompt:"Can the local distributions converge while a global measurement distinguishes the two ensembles more reliably?",
    plots:[["Block excitation count","Blue bars are microcanonical probability masses. Crimson dots give canonical probability masses at matching actual fraction."]],
    headings:["Excitations in block","Microcanonical mass","Canonical mass"],
    evaluate({size,block,target}) {
      size=Number(size);block=Number(block);
      const n=Math.round(size*target), model=ensembleComparison(size,n,block);
      return {
        stats:[["Fixed shell population",n],["Matching canonical probability",model.p],["Matched block mean",model.mean],
          ["Microcanonical block variance",model.microVariance],["Canonical block variance",model.canonicalVariance],
          ["Local total variation",model.localDistance],["Canonical probability of the fixed shell",model.shellMass],
          ["Global total variation",model.globalDistance],["Microcanonical total energy SD / ε",0],
          ["Canonical total energy SD / ε",model.canonicalTotalSD],["Canonical energy per unit SD / ε",model.canonicalTotalSD/size]],
        note:"At matching controls, the conditional canonical microscopic distribution on the full shell is exactly uniform. The single-shell probability controls global distinguishability, while the finite block compares local fluctuations.",
        plots:[{series:[bars(model.micro,blue),dot(indexed(model.canonical),crimson)],domain:[-.5,block+.5],
          xTicks:[0,Math.floor(block/2),block],xLabel:"Excitations in the block",yLabel:"Probability mass"}],
        rows:model.micro.map((p,k)=>[k,p,model.canonical[k]??unavailable])
      };
    }
  }
};

export const foundationLabs = Object.fromEntries(Object.entries(definitions).map(
  ([key, definition]) => [key, root => makeLab(root, definition)]
));
