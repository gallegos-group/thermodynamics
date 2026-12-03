import { select, range } from "./ui.js";
import { binaryEntropy, population } from "./thermal-models.js";
import { accumulate, compareSuddenWork, processPoint, rectangularPaths, relaxation, reservoirTransfer, state } from "./process-models.js";
import { blue, crimson, gold, coordinates, dot, levelPlot, line, populationDrawing,
  samples, signed, stagePresets, stageRange, transferStats } from "./process-ui.js";

const plane = s => [s.x,s.e];
const pathLine = (steps,color,dash=false) => steps.map(step=>line([plane(step.from),plane(step.to)],color,{dash,arrow:true}));
const stateStats = s => [["Excitation probability x",s.x],["Gap e",s.e],["Reduced temperature t",s.t],
  ["Internal energy u",s.u],["Entropy s",s.s]];
const runRows = (name,steps) => {
  const total=accumulate(steps);
  return [name,signed(total.q),signed(total.w),signed(total.du),signed(total.ds)];
};

const modes = [["isothermal","Isothermal"],["adiabatic","Reversible adiabatic"]];
const allModes = [...modes,["fixed-gap","Fixed gap"],["isoenergetic","Isoenergetic"]];

function processDefinition(diagrams) {
  return {
    fields:select("mode","Process constraint",diagrams?modes:allModes)
      +(diagrams?range("t0","Initial reduced temperature t",.3,2,.8,.01)
        :range("x0","Initial excited fraction",.05,.45,.25,.01)+range("e0","Initial gap e",.5,2.5,1,.01))
      +range("progress","Progress along prescribed path",0,1,.5,.01),
    prompt:diagrams?"Which coordinates show an isotherm as horizontal and an isentrope as vertical?"
      :"Can temperature change without heat? Can heat flow while internal energy stays constant?",
    plots:diagrams?[
      ["Population and gap","The marker identifies the selected state on the entire path."],
      ["Temperature and entropy","Axes show t versus s. An isotherm is horizontal and a reversible adiabat is vertical."],
      ["Internal energy and entropy","The path is projected onto u and s; the gap can change along it."],
      ["Generalized force and gap","The force per unit is −x. Its negative integral over the gap is reversible work into the system."]
    ]:[["Population–gap trajectory","The curve shows the complete constrained path; the marker selects the current state."]],
    headings:["Fraction of path","x","e","t","u","s","q","w","Δu","Force / unit"],
    evaluate(values) {
      const {mode,progress}=values;
      const e0=diagrams ? .5 : values.e0;
      const x0=diagrams?population(e0/values.t0):values.x0;
      const at=f=>processPoint(mode,x0,e0,f);
      const current=at(progress);
      const comparison=!diagrams&&mode==="isothermal"?compareSuddenWork(current):null;
      const points=samples().map(at);
      const plot=(convert,x,y)=>coordinates([line(points.map(step=>convert(step.to)),blue),
        dot(...convert(current.to))],x,y);
      const planes=[plot(plane,"Excitation probability x","Gap e")];
      if(diagrams) planes.push(plot(s=>[s.s,s.t],"Entropy s","Reduced temperature t"),
        plot(s=>[s.s,s.u],"Entropy s","Internal energy u"),
        plot(s=>[s.e,s.force],"Gap e","Force per unit Yε/N"));
      return {
        stats:[...stateStats(current.to),...transferStats(current),...(comparison?[
          ["Reversible work into system",signed(comparison.reversibleWork)],
          ["Sudden work into system",signed(comparison.suddenWork)],
          ["Relaxation heat into system",signed(comparison.relaxationHeat)],
          ["Excess work (sudden minus reversible)",comparison.excessWork],
          ["Entropy generated / kB",comparison.generated],
          ["Relative entropy to final equilibrium (nats)",comparison.kl]
        ]:[])],
        note:comparison?"The plot shows the reversible isotherm. The comparison uses the same endpoints: change the gap at frozen population, then let the system relax at the final gap with the original reservoir. The sudden stroke takes no heat; entropy is generated during relaxation."
          :mode==="adiabatic"?"The gap and temperature change at fixed population. There is no heat transfer."
          :"The path is interpreted as reversible with continuously matched thermal contacts wherever the populations change.",
        plots:planes,
        rows:samples(10).map(f=>{const p=at(f),s=p.to;return [f,s.x,s.e,s.t,s.u,s.s,p.q,p.w,p.du,s.force];})
      };
    }
  };
}

export const transferDefinitions = {
  "energy-level-and-population-controls": {
    fields:range("gap","Reduced gap e",.4,2.5,1,.01)+range("population","Excitation probability x",0,1,.3,.01)
      +'<input hidden type="number" name="refE" value="1"><input hidden type="number" name="refX" value=".3">',
    presets:[["Set current state as reference",values=>({refE:values.gap,refX:values.population})]],
    prompt:"Change the population at a fixed gap, then change the gap at a fixed population. Which manipulation leaves entropy unchanged?",
    plots:[["Two energy levels","Ground and excited levels are shown for the reference state (0) and current state (1). The working-unit drawing rounds the population to 20 units."]],
    headings:["State","Ground energy / E*","Excited energy / E*","Excited probability","u","s"],
    evaluate({gap,population,refE,refX}) {
      const ref=state(refX,refE), current=state(population,gap);
      const change=population===refX?(gap===refE?"At the reference state.":"Gap-only change. At frozen population this is parameter work.")
        :gap===refE?"Population-only change. It is heat in this model when thermal contact drives the redistribution."
        :"Both controls changed. Endpoint energy and entropy are known, but a finite heat/work split requires a path.";
      return {
        stats:[["Excitation probability x",current.x],["Gap e",current.e],["Internal energy u",current.u],["Entropy s",current.s],
          ["Reference u",ref.u],["Reference s",ref.s],["Change Δu",current.u-ref.u],["Change Δs",current.s-ref.s]],
        systems:[{title:"Illustrative current population",color:"system-a",state:populationDrawing(population)}],
        note:change,plots:[levelPlot([{at:0,ground:0,excited:refE,x:refX,color:blue},
          {at:1,ground:0,excited:gap,x:population,color:gold}],"State (0 = reference, 1 = current)")],
        rows:[["Reference",0,ref.e,ref.x,ref.u,ref.s],["Current",0,current.e,current.x,current.u,current.s]]
      };
    }
  },
  "path-and-cycle-transfers": {
    fields:range("x1","Initial excitation x₁",.01,.49,.1,.01)+range("x2","Final excitation x₂",.01,.49,.4,.01)
      +range("e1","Initial gap e₁",.25,3,1,.01)+range("e2","Final gap e₂",.25,3,2,.01)
      +select("mode","Path or traversal",[["paths","Compare paths A and B"],["forward","Cycle A forward, B backward"],["reverse","Reverse the cycle"]])
      +select("stage","Cycle progress",stageRange(4))
      +select("overlay","Reversible entropy overlay",[["show","Show ∫ δqrev / t"],["hide","Hide entropy overlay"]]),
    presets:stagePresets(4),
    configure(fields,name){if(name&&name!=="stage"&&name!=="overlay")fields.stage.value=0;},
    prompt:"Will exchanging the order of the two strokes change the integrated heat and work? What remains after closing the loop?",
    plots:[["Two paths and one rectangle","Crimson is path A, dashed blue is path B. In cycle mode arrows indicate the selected orientation; the point marks the current state."]],
    headings:["Path or accumulated traversal","Signed q","Signed w","Δu","Δs"],
    evaluate({x1,x2,e1,e2,mode,stage,overlay}) {
      const paths=rectangularPaths(x1,x2,e1,e2);
      const {pathA,pathB}=paths;
      const cycle=mode==="reverse"?paths.reverseCycle:paths.cycle;
      const active=mode==="paths"?[...pathLine(pathA,crimson),...pathLine(pathB,blue,true)]
        :cycle.map((step,i)=>line([plane(step.from),plane(step.to)],i<Number(stage)?crimson:blue,{arrow:true,dash:i>=Number(stage)}));
      const current=Number(stage)>0?cycle[Number(stage)-1].to:cycle[0].from;
      if(mode!=="paths")active.push(dot(...plane(current),gold));
      const A=accumulate(pathA),B=accumulate(pathB),total=accumulate(cycle,Number(stage)),closed=accumulate(cycle);
      return {
        activeControls:["x1","x2","e1","e2","mode","overlay",...(mode==="paths"?[]:["stage"])],
        stats:[["Path A signed q",A.q],["Path A signed w",A.w],["Path B signed q",B.q],["Path B signed w",B.w],
          ["Common Δu",A.du],["Enclosed area",paths.area],
          ...(mode==="paths"?[]:[["Accumulated signed q",total.q],["Accumulated signed w",total.w],
            ["Accumulated Δu",total.du],["Complete-cycle signed w",closed.w]]),
          ...(overlay==="show"?[["Path A ∫ δqrev / t",A.ds],["Path B ∫ δqrev / t",B.ds],
            ["Cycle ∮ δqrev / t",closed.ds]]:[])],
        note:overlay==="show"?"On a thermal stroke, δqrev / t = ln[(1−x)/x] dx = dh. The analytic integral is the endpoint entropy difference on either path. These contacts must be matched to the instantaneous temperature."
          :"The oriented rectangle changes the signs of net q and w on reversal. A loop drawn in state space does not supply a pair of physical reservoirs.",
        plots:[coordinates(active,"Excitation probability x","Gap e")],
        rows:[runRows("Path A",pathA),runRows("Path B",pathB),runRows("Cycle at selected stroke",cycle.slice(0,Number(stage))),runRows("Complete cycle",cycle)]
      };
    }
  },
  "reservoir-entropy-generation": {
    fields:range("hot","Reservoir A temperature (K)",300,1000,600)+range("cold","Reservoir B temperature (K)",200,600,300)+range("q","Heat transferred A → B (J)",100,5000,1000,10),
    presets:[["Equal-temperature limit",values=>({cold:values.hot})]],
    configure(fields){fields.cold.max=fields.hot.value;},
    prompt:"Which reservoir loses entropy, and how does the total change as the temperature difference shrinks?",
    plots:[["Signed entropy changes","Index 0 is donor A, 1 is recipient B, and 2 is total generation."]],
    headings:["Contribution","Signed entropy (J/K)"],
    evaluate({hot,cold,q}) {
      const result=reservoirTransfer(hot,Math.min(hot,cold),q);
      const values=[result.donor,result.recipient,result.generated];
      return {
        stats:[["Heat direction",hot===cold?"Equal-temperature limit":"A → B"],["A entropy change (J/K)",result.donor],
          ["B entropy change (J/K)",result.recipient],["Total entropy generation (J/K)",result.generated]],
        note:"This is constant-temperature energy and entropy accounting. The equal-temperature limit gives zero generation and does not predict heat conduction at a finite rate.",
        plots:[{series:[{points:values.map((v,i)=>[i,v]),style:"bars",color:crimson}],domain:[-.5,2.5],xTicks:[0,1,2],
          xLabel:"Contribution (see key)",yLabel:"Entropy change (J/K)",yMin:Math.min(...values)*1.1,yMax:Math.max(...values)*1.1}],
        rows:["Donor A","Recipient B","Total generation"].map((name,i)=>[name,values[i]])
      };
    }
  },
  "thermal-relaxation-entropy": {
    fields:range("x0","Initial excitation probability",0,1,.5,"any")+range("tau","Reservoir kB Tᵣ / ε",.1,3,.3,.01)
      +range("progress","Interpolation progress a",0,1,1,.01),
    presets:[["Cooling",{x0:.5,tau:.3}],["Heating",{x0:0,tau:1}],["Start at equilibrium",({tau})=>({x0:population(1/tau)})]],
    prompt:"Can a cooling system lose entropy while the combined system and reservoir gain entropy?",
    plots:[["Entropy changes along interpolation","Blue is system entropy change, dashed gold is reservoir entropy change, and crimson is their sum. Progress is a path parameter."]],
    headings:["Progress","x","Q / (Nε)","System ΔS / (NkB)","Reservoir ΔS / (NkB)","Generation","KL difference"],
    evaluate({x0,tau,progress}) {
      const at=a=>relaxation(x0,tau,a);
      const result=at(progress);
      const xs=samples();
      const series=[line(xs.map(a=>[a,at(a).ds]),blue),line(xs.map(a=>[a,at(a).bath]),gold,{dash:true}),
        line(xs.map(a=>[a,at(a).generated]),crimson),dot(progress,result.generated)];
      return {stats:[["Initial populated fraction",x0],["Current populated fraction",result.x],["Equilibrium fraction",result.eq],
        ["Signed heat Q / (Nε)",result.q],["System ΔS / (NkB)",result.ds],["Reservoir ΔS / (NkB)",result.bath],
        ["Generation / (NkB)",result.generated],["Independent KL difference",result.kl]],
        note:"The interpolated path approaches the reservoir equilibrium. The progress slider does not represent physical time.",
        plots:[coordinates(series,"Interpolation progress a","Entropy change / (NkB)")],
        rows:samples(10).map(a=>{const r=at(a);return [a,r.x,r.q,r.ds,r.bath,r.generated,r.kl];})};
    }
  },
  "two-state-process-paths":processDefinition(false),
  "coordinated-property-diagrams":processDefinition(true)
};
