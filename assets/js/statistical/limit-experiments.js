import { range, select } from "./ui.js";
import { degenerateLevels, demagnetization, kineticPoint } from "./process-models.js";
import { blue, crimson, gold, dot, levelPlot, line, populationDrawing, samples } from "./process-ui.js";

const degeneracies=[1,2,4].map(value=>[value,value]);
const displayRate = rate => Number.isFinite(rate)?rate:"Diverges at the initial endpoint";

export const limitDefinitions = {
  "ground-degeneracy": {
    fields:select("g0","Ground level degeneracy",degeneracies)+select("g1","Excited level degeneracy",degeneracies)
      +range("tau","Reduced temperature τ = kB T / ε",0,3,.3,.01),
    presets:[["Select the zero-temperature limit",{tau:0}]],
    prompt:"If there are several exactly degenerate ground states, can total excitation vanish while entropy remains positive?",
    plots:[["Entropy and residual entropy","Blue shows the canonical entropy. The dashed gold line is the uniform ground-level residual."],
      ["Fixed-gap heat capacity","Crimson shows the equilibrium heat capacity. It vanishes at the analytic zero-temperature endpoint."]],
    headings:["Microscopic state","Energy / ε","Probability per microstate"],
    evaluate({g0,g1,tau}) {
      g0=Number(g0);g1=Number(g1);
      const result=degenerateLevels(g0,g1,tau);
      const ts=samples(150).map(f=>3*f);
      const residual=Math.log(g0);
      return {
        stats:[["Mean energy U / (Nε)",result.x],["Ground probability per state",result.ground],
          ["Excited probability per state",result.excited],["Entropy S / (NkB)",result.entropy],
          ["Residual entropy / (NkB)",residual],["Heat capacity Cε / (NkB)",result.capacity],
          ["High-temperature entropy limit",Math.log(g0+g1)]],
        note:tau===0?"This is the equilibrium limit T → 0⁺ at fixed positive gap. A uniform ground manifold and a selected pure ground state have different entropies."
          :"The model's gapped low-temperature behavior is exponential. At sufficiently high temperature every microscopic state approaches the same probability.",
        plots:[
          {series:[line(ts.map(t=>[t,degenerateLevels(g0,g1,t).entropy]),blue),
            line([[0,residual],[3,residual]],gold,{dash:true}),dot(tau,result.entropy)],domain:[0,3],
            xLabel:"Reduced temperature τ",yLabel:"Entropy S / (NkB)",yMax:Math.log(g0+g1)*1.08},
          {series:[line(ts.map(t=>[t,degenerateLevels(g0,g1,t).capacity]),crimson),dot(tau,result.capacity)],domain:[0,3],
            xLabel:"Reduced temperature τ",yLabel:"Heat capacity Cε / (NkB)"}
        ],
        rows:[...Array.from({length:g0},(_,i)=>["Ground "+(i+1),0,result.ground]),
          ...Array.from({length:g1},(_,i)=>["Excited "+(i+1),1,result.excited])]
      };
    }
  },
  "adiabatic-demagnetization": {
    fields:range("t0","Initial reduced temperature t₀",.5,5,2,.01)
      +range("e0","Initial gap e₀",.5,3,2,.01)+range("ratio","Remaining field ratio B₂/B₁",.01,1,.25,.01)
      +select("reference","Level diagram energy reference",[["zeeman","Physical Zeeman levels"],["shifted","Shifted 0 and e levels"]]),
    presets:[["Restore the initial field",{ratio:1}]],
    prompt:"Can the spin system cool at fixed probability and zero heat? Does changing the field-dependent energy reference also change the calculated work?",
    plots:[["Initial and final spin levels","0 shows the initial pair of levels. 1 shows the scaled pair. Both states have the same excitation probability."]],
    headings:["State","Ground energy / E*","Excited energy / E*","t","x","s"],
    evaluate({t0,e0,ratio,reference}) {
      const result=demagnetization(t0,e0,ratio);
      const rangeFor=e=>reference==="zeeman"?[-e/2,e/2]:[0,e];
      const [g0,u0]=rangeFor(e0),[g1,u1]=rangeFor(result.e);
      return {
        stats:[["Frozen excitation probability",result.x],["Initial t",t0],["Final t",result.t],
          ["Initial gap e",e0],["Final gap e",result.e],["Common e/t",e0/t0],
          ["Signed heat q",0],["Entropy change Δs",0],["Physical Zeeman work on system",result.physicalWork],
          ["Shifted-model work on system",result.shiftedWork]],
        systems:[{title:"Illustrative preserved population",state:populationDrawing(result.x),color:"system-a"}],
        note:"Scaling the gap preserves the population and entropy, and the physical Zeeman and shifted spectra differ by a field-dependent energy offset. The singular zero-field limit does not yield an attained absolute-zero thermal equilibrium.",
        plots:[levelPlot([{at:0,ground:g0,excited:u0,x:result.x,color:blue},{at:1,ground:g1,excited:u1,x:result.x,color:gold}],
          "State (0 = initial, 1 = final)")],
        rows:[["Initial",g0,u0,t0,result.x,result.s],["Final",g1,u1,result.t,result.x,result.s]]
      };
    }
  },
  "same-equilibrium-different-rates": {
    fields:range("b","Gap divided by kB T",.1,3,1,.01)+range("x0","Initial excitation probability",0,1,.9,.01)
      +range("slow","Slow relaxation time (s)",1,10,5,.1)+range("time","Elapsed time (s)",0,30,3,.1),
    presets:[["Return to time zero",{time:0}],["Select one slow time constant",({slow})=>({time:slow})]],
    prompt:"If two systems have identical canonical equilibrium populations, must they reach those populations at the same rate?",
    plots:[["Population relaxation with prescribed rates","Blue shows τ = 0.5 s. Crimson shows the adjustable slower relaxation. The dashed gold line marks common equilibrium."],
      ["Entropy remaining to be produced","Blue is the fast case and crimson the slow case. Both have the same initial deficit and reach zero deficit at equilibrium."]],
    headings:["Elapsed seconds","Fast trajectory x","Slow trajectory x","Common equilibrium","Fast deficit D (nats)","Slow deficit D (nats)"],
    evaluate({b,x0,slow,time}) {
      const fast=kineticPoint(b,x0,.5,time), delayed=kineticPoint(b,x0,slow,time);
      const ts=samples(240).map(f=>30*f);
      const fastCurve=ts.map(t=>kineticPoint(b,x0,.5,t));
      const slowCurve=ts.map(t=>kineticPoint(b,x0,slow,t));
      return {
        stats:[["Common equilibrium",fast.equilibrium],["Fast current population",fast.x],["Slow current population",delayed.x],
          ["Fast k01 (1/s)",fast.up],["Fast k10 (1/s)",fast.down],["Slow k01 (1/s)",delayed.up],["Slow k10 (1/s)",delayed.down],
          ["Fast entropy produced / kB",fast.generated],["Slow entropy produced / kB",delayed.generated],
          ["Fast production rate (kB/s)",displayRate(fast.productionRate)],["Slow production rate (kB/s)",displayRate(delayed.productionRate)]],
        note:"Seconds are set by the prescribed rates. Changing the rates changes the timing of entropy production, while the total produced after complete relaxation is the same.",
        plots:[{series:[line(ts.map((t,i)=>[t,fastCurve[i].x]),blue),
          line(ts.map((t,i)=>[t,slowCurve[i].x]),crimson),
          line([[0,fast.equilibrium],[30,fast.equilibrium]],gold,{dash:true}),
          dot(time,fast.x,blue),dot(time,delayed.x,crimson)],domain:[0,30],yMin:0,yMax:1,
          xLabel:"Elapsed time (s)",yLabel:"Excitation probability"},
          {series:[line(ts.map((t,i)=>[t,fastCurve[i].deficit]),blue),
            line(ts.map((t,i)=>[t,slowCurve[i].deficit]),crimson),
            dot(time,fast.deficit,blue),dot(time,delayed.deficit,crimson)],domain:[0,30],yMin:0,
            xLabel:"Elapsed time (s)",yLabel:"Relative entropy D (nats)"}],
        rows:[0,.5,1,slow,10,20,30].map(t=>{
          const f=kineticPoint(b,x0,.5,t), s=kineticPoint(b,x0,slow,t);
          return [t,f.x,s.x,fast.equilibrium,f.deficit,s.deficit];
        })
      };
    }
  }
};
