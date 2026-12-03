import { makeLab } from "./thermal-experiments.js";
import { binaryEntropy, entropy } from "./thermal-models.js";
import { binaryCorrelation, collectiveSD, constrainedProbabilities, equallySpaced, freeEnergyTrial, meanEnergyDistribution, relativeEntropy, unevenSpectrum } from "./variational-models.js";
import { triangleChart } from "./probability-landscape.js";
import { colors, indexed, integer, number, range, select } from "./ui.js";

const { crimson, blue, gold } = colors;
const points=(a,b,n=100)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const bars=(values,color)=>({points:indexed(values),style:"bars",color});
const line=(xs,f,color,dash=false)=>({points:xs.map(x=>[x,f(x)]),color,dash});
const dot=(x,y,color)=>({points:[[x,y]],style:"points",color});
const guide=(value,color=gold)=>({value,color});
const levelsFor = value => value==="even" ? equallySpaced : unevenSpectrum;
const inverseSetting = values => values.mode==="temperature" ? 1/values.tau : values.b;

const definitions = {
  "constrained-probability-landscape": {
    fields:range("a","a sets p₃ = a/3",0,1,.3,"any")+range("b","b allocates the remaining range to p₂",0,1,.6,"any"),
    presets:[["Optimize at fixed mean",()=>{
      const {masses}=meanEnergyDistribution(equallySpaced,1);
      const a=3*masses[3];
      return {a,b:2*masses[2]/(1-a)};
    }]],
    prompt:"Do all probability assignments at the same mean energy have the same entropy?",
    plots:[["Feasible probability triangle","Crimson shading grows darker with entropy. The circle marks the trial distribution and the square marks the global maximum. The edges are p₂ ≥ 0, p₃ ≥ 0, 2p₂ + 3p₃ ≤ 1.",triangleChart]],
    headings:["Microscopic state","Energy / ε","Trial probability","Maximum-entropy probability"],
    evaluate({a,b}) {
      const p=constrainedProbabilities(a,b);
      const optimum=meanEnergyDistribution(equallySpaced,1);
      const trialEntropy=entropy(p);
      const mean=p.reduce((sum,value,i)=>sum+i*value,0);
      return {
        stats:[...p.map((value,i)=>["Trial p"+i,value]),["Mean energy / ε",mean],["Trial entropy H (nats)",trialEntropy],
          ["Maximum entropy (nats)",optimum.entropy],["Exact entropy gap (nats)",relativeEntropy(p,optimum.masses)],
          ["Effective number exp(H)",Math.exp(trialEntropy)],["Optimal λ ε",optimum.b]],
        note:"Each point represents a distribution at the same mean energy. The entropy gap equals the relative entropy of the trial distribution to the optimum, including at the vertices.",
        plots:[{selected:[p[2],p[3]],optimum:[optimum.masses[2],optimum.masses[3]],max:optimum.entropy}],
        rows:p.map((value,i)=>[i,i,value,optimum.masses[i]])
      };
    }
  },
  "mean-energy-and-inverse-temperature": {
    fields:select("spectrum","Nondegenerate spectrum",[["even","0, 1, 2, 3 ε"],["uneven","0, 0.5, 1, 3 ε"]])
      + range("u","Requested mean energy U / ε",.01,2.99,1,.005),
    presets:[["Use uniform-distribution mean",({spectrum})=>{
      const levels=levelsFor(spectrum);
      return {u:levels.reduce((sum,value)=>sum+value,0)/levels.length};
    }]],
    prompt:"Is zero inverse temperature always halfway between the lowest and highest energies?",
    plots:[["Maximum-entropy state probabilities","The four bars represent probabilities of individual nondegenerate states. Energies and unnormalized weights are listed below."]],
    headings:["State","Energy / ε","Statistical weight","Probability"],
    evaluate({spectrum,u}) {
      const levels=levelsFor(spectrum);
      const model=meanEnergyDistribution(levels,u);
      return {
        stats:[["Requested mean energy / ε",u],["Computed mean energy / ε",model.mean],
          ["Absolute mean residual",Math.abs(model.mean-u)],["Multiplier λ ε",model.b],
          ["Entropy H (nats)",model.entropy],["Energy variance / ε²",model.variance],
          ...model.masses.map((value,i)=>["Probability of state "+i,value])],
        note:"The multiplier is a physical inverse temperature only in the canonical interpretation. A uniform distribution averages all microscopic energies, including any nonuniform spacing.",
        plots:[{series:[bars(model.masses,crimson)],domain:[-.5,3.5],xTicks:[0,1,2,3],yMax:1,xLabel:"Microscopic state",yLabel:"Probability mass"}],
        rows:levels.map((value,i)=>[i,value,Math.exp(model.logFactors[i]),model.masses[i]])
      };
    }
  },
  "joint-correlations-and-entropy": {
    fields:range("c","Binary correlation c",-1,1,0,.01),
    presets:[["Perfect anticorrelation",{c:-1}],["Independent",{c:0}],["Perfect correlation",{c:1}]],
    prompt:"Can two preparations have the same joint entropy and mean energy but different energy fluctuations?",
    plots:[["Energy probabilities","Blue bars group the four configurations by energy. The state probabilities are listed in the table."]],
    headings:["Configuration","Energy / ε","Probability"],
    evaluate({c}) {
      const model=binaryCorrelation(c);
      const states=["00","01","10","11"];
      return {
        stats:[...model.joint.map((value,i)=>["State "+states[i],value]),
          ["Marginal entropy A (nats)",model.marginal],["Marginal entropy B (nats)",model.marginal],
          ["Joint entropy (nats)",model.jointEntropy],["Mutual information (nats)",model.information],
          ["Signed excitation covariance",model.covariance],
          ["Mean energy / ε",model.mean],["Energy variance / ε²",model.variance]],
        note:c===-1?"At perfect anticorrelation every realization has one excitation, as in a fixed-energy constraint."
          :c===0?"The marginals are independent and fair, as in the original two-coin model."
          :"Reverse the sign of c to see the same mutual information with the opposite covariance. These trials use the additive energy model with fair marginals.",
        plots:[{series:[bars(model.energy,blue)],domain:[-.5,2.5],xTicks:[0,1,2],yMax:1,xLabel:"Energy / ε",yLabel:"Probability mass"}],
        rows:model.joint.map((value,i)=>[states[i],[0,1,1,2][i],value])
      };
    }
  },
  "collective-fluctuations": {
    fields:range("logN","System size (log₁₀ N)",1,6,2,.01)+range("c","Common pair correlation c",0,1,.05,.01),
    prompt:"Can increasing the number of units remove fluctuations if the common correlation persists?",
    plots:[["Collective standard deviation","Both axes are logarithmic. Solid crimson is the common-correlation result, dashed blue is the independent comparison, and the horizontal gold reference is √c when c > 0."]],
    headings:["Units","Correlated SD","Independent SD","Limiting SD"],
    evaluate({logN,c}) {
      const n=Math.round(10**logN), log=points(1,6);
      const correlated=k=>Math.log10(collectiveSD(10**k,c));
      const independent=k=>-k/2;
      const series=[line(log,correlated,crimson),line(log,independent,blue,true),dot(Math.log10(n),Math.log10(collectiveSD(n,c)),crimson)];
      if(c>0) series.push(line([1,6],()=>Math.log10(c)/2,gold,true));
      return {
        stats:[["Units N",integer(n)],["Common pair correlation",c],["Correlated SD",collectiveSD(n,c)],
          ["Independent SD",collectiveSD(n,0)],["Large-N limiting SD",Math.sqrt(c)]],
        note:"Marginal variance is one. This is an analytical common-correlation model; ordinary fluids need not retain a finite correlation between arbitrarily distant constituents.",
        plots:[{series,domain:[1,6],xTicks:[1,2,3,4,5,6],yTicks:[-3,-2,-1,0],
          xFormat:k=>["10","100","1k","10k","100k","1M"][k-1],yFormat:k=>number(10**k),yMin:-3,yMax:0.01,
          xLabel:"Number of units (log scale)",yLabel:"SD of the average (log scale)"}],
        rows:[10,100,1000,10000,100000,1000000,n].sort((a,b)=>a-b)
          .filter((v,i,arr)=>i===0||v!==arr[i-1]).map(v=>[v,collectiveSD(v,c),collectiveSD(v,0),Math.sqrt(c)])
      };
    }
  },
  "free-energy-landscape": {
    fields:select("mode","Reservoir control",[["temperature","Positive reduced temperature"],["inverse","Generalized inverse temperature"]])
      +range("tau","Reduced temperature τ = kB T / ε",.05,3,.7,.01)
      +range("b","Reduced inverse temperature b = β ε",-4,4,0,.05)
      +range("x","Trial excited-state probability x",0,1,.7,"any"),
    presets:[["Select exact equilibrium",values=>({x:freeEnergyTrial(values.x,inverseSetting(values)).equilibrium})]],
    prompt:"How does the equilibrium probability balance energy and entropy? What changes when inverse temperature becomes negative?",
    plots:[["Trial landscape","In temperature mode: blue is energy, dashed gold is −TS, and crimson is Helmholtz free energy. In inverse-temperature mode: crimson is the dimensionless excess. The gold line marks equilibrium and the crimson dot marks the trial."]],
    headings:["Trial x","Energy / ε","Entropy H (nats)","−TS / ε","F / ε","Φ − Φeq","KL (nats)"],
    evaluate(values) {
      const {x,mode}=values;
      const b=inverseSetting(values);
      const model=freeEnergyTrial(x,b);
      const {tau,equilibrium}=model;
      const xs=points(0,1);
      let series,yMin,yMax,yLabel;
      if(mode==="temperature"){
        series=[line(xs,v=>v,blue),line(xs,v=>-tau*binaryEntropy(v),gold,true),
          line(xs,v=>v-tau*binaryEntropy(v),crimson),dot(x,model.freeEnergy,crimson)];
        yMin=-tau*Math.LN2-.05;yMax=1.05;yLabel="Energy terms / ε";
      }else{
        series=[line(xs,v=>freeEnergyTrial(v,b).gap,crimson),dot(x,model.gap,crimson)];
        yMin=0;yMax=Math.max(freeEnergyTrial(0,b).gap,freeEnergyTrial(1,b).gap)*1.04;yLabel="Dimensionless excess Φ − Φeq";
      }
      return {
        activeControls:["mode",mode==="temperature"?"tau":"b","x"],
        stats:[["Equilibrium probability",equilibrium],["Trial probability",x],["Trial entropy H (nats)",model.h],
          ["Trial F / ε",model.freeEnergy??"Undefined at β = 0"],["Excess F / ε",model.excess??"Undefined at β = 0"],
          ["Independently evaluated KL (nats)",model.divergence],["τ × KL",tau===null?"Undefined at β = 0":tau*model.divergence],
          ["Dimensionless excess Φ − Φeq",model.gap],["Helmholtz extremum",b>0?"Minimum":b<0?"Maximum":"Temperature form undefined"]],
        note:b===0?"At β = 0, the dimensionless functional still minimizes at the uniform distribution. No temperature-form free energy is evaluated."
          :b<0?"A bounded spectrum permits negative temperature. The Helmholtz landscape has a maximum, while the dimensionless excess still has a minimum at equilibrium."
          :"At positive temperature the excess free energy is the cost of choosing this trial instead of the equilibrium distribution. Moving the trial control compares distributions at a fixed reservoir temperature.",
        plots:[{series,domain:[0,1],xLabel:"Excited-state trial probability x",yLabel,yMin,yMax,marks:[guide(equilibrium)]}],
        rows:[0,.25,.5,.75,1,x,equilibrium].sort((a,b)=>a-b).filter((v,i,arr)=>i===0||v!==arr[i-1]).map(v=>{
          const trial=freeEnergyTrial(v,b);
          return [v,v,trial.h,tau===null?"—":-tau*trial.h,trial.freeEnergy??"—",trial.gap,trial.divergence];
        })
      };
    }
  }
};

export const variationalLabs=Object.fromEntries(Object.entries(definitions).map(
  ([name,definition])=>[name,root=>makeLab(root,definition)]
));
