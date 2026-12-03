import { accumulate, carnotCycle, engineBudget, engineFeasibility, ottoCycle, refrigeration, state } from "./process-models.js";
import { slope } from "./thermal-models.js";
import { range, select } from "./ui.js";
import { blue, crimson, gold, coordinates, dot, levelPlot, line, populationDrawing,
  samples, signed, stackChart, stagePresets, stageRange, transferStats } from "./process-ui.js";

const plane = s => [s.x,s.e];
const entropyPlane = s => [s.s,s.t];
const sectionHeadings=["Stage","Start (x, e)","End (x, e)","Signed q","Signed w","Δu","Δs"];
const showState = s => s.x.toFixed(4)+", "+s.e.toFixed(4);

function stageInfo(steps, stage, names) {
  const i=Number(stage), current=i>0?steps[i-1].to:steps[0].from;
  const total=accumulate(steps,i);
  const selected=i?steps[i-1]:{q:0,w:0,du:0,ds:0};
  return {
    current,
    stats:[["Selected stage",i?names[i-1]:"Initial state"],["Current x",current.x],["Current gap e",current.e],
      ...transferStats(selected),["Accumulated signed q",total.q],["Accumulated signed w",total.w],["Accumulated Δu",total.du]],
    rows:steps.map((p,j)=>[names[j],showState(p.from),showState(p.to),signed(p.q),signed(p.w),signed(p.du),signed(p.ds)])
  };
}

function cyclePaths(steps,selected,convert,reversible=false) {
  return steps.map((step,i)=>{
    const a=step.from,b=step.to;
    const coordinates=samples(reversible?50:1).map(f=>{
      const x=a.x+f*(b.x-a.x);
      const e=reversible&&i%2===0&&f>0&&f<1?a.t*slope(x):a.e+f*(b.e-a.e);
      return convert(state(x,e));
    });
    return line(coordinates,i===selected-1?crimson:blue,{arrow:true,dash:i===1||i===3});
  });
}

function resetStage(fields,name) { if(name&&name!=="stage") fields.stage.value=0; }
const thermalControls = (hot,cold) => range("th","Hot reduced temperature tH",...hot)+range("tc","Cold reduced temperature tC",...cold);
const stageControls = select("stage","Completed cycle strokes",stageRange(4));
const shades={heat:"rgba(134,96,21,0.22)",reject:"rgba(47,93,138,0.32)"};

export const cycleDefinitions = {
  "two-level-otto-cycle": {
    fields:thermalControls([1.1,5,3,.01],[.2,1,1,.01])
      +range("eh","Hot stroke gap eH",1.5,4,2,.01)+range("ec","Cold stroke gap eC",.3,1.4,1,.01)+stageControls,
    presets:[...stagePresets(4),["Engine",{th:3,tc:1,eh:2,ec:1,stage:0}],
      ["Refrigerator",{th:2,tc:1,eh:3,ec:1,stage:0}],["Zero output",{th:2,tc:1,eh:2,ec:1,stage:0}]],
    configure:resetStage,
    prompt:"Can both reservoir temperatures be unequal yet the Otto cycle deliver no work, or require input work?",
    plots:[
      ["Otto population–gap cycle","Arrows trace the stroke sequence. Dashed legs preserve populations. The crimson stroke is the current selection."],
      ["Selected microscopic levels","The energy gap changes only on adiabatic strokes; moving between levels on thermal strokes changes population."]
    ],
    headings:sectionHeadings,
    evaluate({th,tc,eh,ec,stage}) {
      const cycle=ottoCycle(th,tc,eh,ec);
      const names=["Hot contact","Isolated gap reduction","Cold contact","Isolated gap increase"];
      const {current,stats,rows}=stageInfo(cycle.steps,stage,names);
      const series=cyclePaths(cycle.steps,Number(stage),plane);
      series.push(dot(...plane(current),gold));
      const heatH=cycle.steps[0].q,heatC=cycle.steps[2].q;
      return {
        stats:[["Operating mode",cycle.mode],["Hot equilibrium xH",cycle.xh],["Cold equilibrium xC",cycle.xc],
          ...stats,["Hot contact signed q",heatH],["Cold contact signed q",heatC],
          ["Reduced gap mismatch bC − bH",cycle.a],
          ...(cycle.mode==="Engine"?[["Work output",cycle.workOut],["Efficiency",cycle.efficiency],["Carnot engine bound",cycle.engineBound],
            ["Efficiency shortfall from Carnot",cycle.nearBoundary.efficiencyDeficit],
            ["Leading work output near zero output",cycle.nearBoundary.leadingWork],
            ["Leading entropy generation near zero output / kB",cycle.nearBoundary.leadingEntropy]]
            :cycle.mode==="Refrigerator"?[["Work input",accumulate(cycle.steps).w],["Cooling COP",cycle.cop],["Reversible cooling COP",cycle.refrigeratorBound]]
              :[["Performance ratio","Undefined at zero output"]]),
          ["Reservoir entropy generation Δs",cycle.generated],["Independent two-contact KL sum",cycle.kl]],
        systems:[{title:"Selected working population",state:populationDrawing(current.x),color:"system-a"}],
        note:"The thermal strokes fully equilibrate at fixed gaps. In engine mode the limiting work and entropy estimates are leading terms for small positive bC − bH at fixed hot gap and bath temperatures. The cycle specifies no duration or power.",
        plots:[coordinates(series,"Excitation probability x","Gap e"),
          levelPlot([{at:0,ground:0,excited:current.e,x:current.x,color:blue}],"Selected state")],
        rows
      };
    }
  },
  "two-state-carnot-cycle": {
    fields:thermalControls([2,5,3,.01],[.5,1.9,1,.01])
      +range("xa","Lower excitation probability xₐ",.01,.24,.1,.01)+range("xb","Upper excitation probability xᵦ",.25,.49,.4,.01)+stageControls,
    presets:stagePresets(4),configure:resetStage,
    prompt:"Does the same reversible cycle form a rectangle in both temperature–entropy and population–gap coordinates?",
    plots:[["Carnot temperature–entropy cycle","Gold shading includes all absorbed heat; blue overlays rejected heat. The strip between reservoir temperatures is net output work."],
      ["Microscopic population–gap cycle","The same strokes have curved isotherms in these coordinates. Dashed strokes preserve the populations."]],
    headings:["State or stroke","Coordinates (x, e, t, s)","Signed q","Signed w","Δu","Δs"],
    evaluate({th,tc,xa,xb,stage}) {
      const cycle=carnotCycle(th,tc,xa,xb);
      const { current,stats }=stageInfo(cycle.steps,stage,["Hot isotherm","Adiabatic cooling","Cold isotherm","Adiabatic heating"]);
      const [a,b]=cycle.states;
      const area=(height,color)=>({style:"area",color,points:[[a.s,0],[b.s,0],[b.s,height],[a.s,height]]});
      const ts=[area(th,shades.heat),area(tc,shades.reject),...cyclePaths(cycle.steps,Number(stage),entropyPlane,true),dot(...entropyPlane(current),gold)];
      const xe=[...cyclePaths(cycle.steps,Number(stage),plane,true),dot(...plane(current),gold)];
      const rows=cycle.states.map((s,i)=>["ABCD"[i],[s.x,s.e,s.t,s.s].map(value=>value.toFixed(5)).join(", "),"—","—","—","—"]);
      for(let i=0;i<cycle.steps.length;i++){
        const p=cycle.steps[i];
        rows.push(["ABCD"[i]+" → "+"ABCD"[(i+1)%4],"—",signed(p.q),signed(p.w),signed(p.du),signed(p.ds)]);
      }
      return {
        stats:[...stats,["Hot heat input",cycle.qh],["Cold heat rejected",cycle.qc],["Net work output",cycle.workOut],
          ["Efficiency",cycle.efficiency],["Reservoir entropy generation Δs",cycle.generated]],
        note:"Heat equals the area under a reversible stroke in the t–s plot. The rectangle gives finite work per cycle. A quasistatic limit does not specify finite power.",
        plots:[{...coordinates(ts,"Entropy per unit s","Reduced temperature t"),yMin:0},
          coordinates(xe,"Excitation probability x","Gap e")],rows
      };
    }
  },
  "engine-irreversibility-budget": {
    fields:range("th","Hot reservoir (K)",450,1200,600)+range("tc","Cold reservoir (K)",200,400,300)
      +range("qh","Hot heat input (J)",100,5000,1000,10)+range("f","Fraction of reversible work lost",0,1,.25,.01),
    presets:[["Reversible limit",{f:0}],["Zero work output",{f:1}]],
    prompt:"At the same heat input and temperatures, where does the energy that could have become output work go?",
    plots:[["Equal-scale energy budgets","0 is the reversible budget and 1 is the actual budget. Crimson is work, blue is minimum rejection, and gold is extra rejection."]],
    headings:["Budget","Work output (J)","Minimum rejection (J)","Extra rejection (J)"],
    evaluate({th,tc,qh,f}) {
      const result=engineBudget(th,tc,qh,f);
      return {
        stats:[["Performance",f===1?"Zero work output":"Engine budget"],["Reversible work (J)",result.reversible],
          ["Actual work (J)",result.work],["Minimum rejection (J)",result.minimumRejection],["Extra rejection (J)",result.extra],
          ["Total rejection (J)",result.qc],["Efficiency",result.efficiency],["Entropy generation (J/K)",result.generated]],
        note:"The prescribed loss fraction is a performance assumption. The extra heat rejection equals the lost work opportunity, so the two budgets still sum to the same input.",
        plots:[stackChart([{amounts:[result.reversible,result.work],color:crimson},
          {amounts:[result.minimumRejection,result.minimumRejection],color:blue},{amounts:[0,result.extra],color:gold}],
          2,qh,"Budget index (see key)","Energy (J)")],
        rows:[["Reversible",result.reversible,result.minimumRejection,0],["Actual",result.work,result.minimumRejection,result.extra]]
      };
    }
  },
  "refrigerator-heat-pump": {
    fields:range("tc","Cold reservoir (K)",230,295,273)+range("th","Hot reservoir (K)",300,360,303)
      +range("f","Fraction of reversible cooling COP",.1,1,.5,.01)+range("work","Work input (J)",100,2000,1000,10),
    presets:[["Reversible limit",{f:1}]],
    prompt:"If the temperature lift increases at fixed cold temperature, what happens to the reversible cooling COP?",
    plots:[["Cooling and heat delivery","0 shows cooling (blue) plus work input (crimson). 1 shows heat delivered (gold). Both bars are on the same energy scale."]],
    headings:["Transfer magnitude","Energy (J)"],
    evaluate({tc,th,f,work}) {
      const result=refrigeration(tc,th,f,work);
      return {
        stats:[["Cooling COP",result.cop],["Heat-pump COP",result.heatPumpCop],["Reversible cooling COP",result.limit],
          ["Cooling heat QC (J)",result.qc],["Work input (J)",work],["Hot-side heat QH (J)",result.qh],
          ["Entropy generation (J/K)",result.generated]],
        note:"The fraction sets performance relative to a reversible machine. A heating COP above one reflects energy carried from the cold reservoir plus the work input.",
        plots:[stackChart([{amounts:[result.qc,0],color:blue},{amounts:[work,0],color:crimson},
          {amounts:[0,result.qh],color:gold}],2,result.qh,"Budget index (see key)","Energy (J)")],
        rows:[["Cold heat extracted",result.qc],["Work supplied",work],["Hot heat delivered",result.qh]]
      };
    }
  },
  "cyclic-engine-feasibility": {
    fields:range("qh","Hot heat input at 600 K (J)",100,1500,1000)
      +range("qc","Heat rejected at 300 K (J)",0,1500,300)+range("work","Proposed work output (J)",0,1500,700),
    presets:[["Energy-balanced but forbidden",{qh:1000,qc:300,work:700}],
      ["Irreversible admissible budget",{qh:1000,qc:650,work:350}],
      ["Reversible benchmark",{qh:1000,qc:500,work:500}],
      ["Unbalanced proposal",{qh:1000,qc:300,work:600}]],
    prompt:"Can a device satisfy energy conservation and still be forbidden by the entropy balance?",
    plots:[["Proposed energy transfers","0 is hot-side input in gold. 1 shows proposed cold-side rejection in blue and work output in crimson."]],
    headings:["Constraint","Residual","Required condition"],
    evaluate({qh,qc,work}) {
      const result=engineFeasibility(qh,qc,work);
      const balanced=result.residual===0;
      const allowed=result.reservoirEntropy>=0;
      return {
        stats:[["First-law residual (J)",result.residual],["Energy balance",balanced?"Pass":"Fail"],
          [balanced?"Reservoir entropy change (J/K)":"Proposed reservoir entropy change (J/K)",result.reservoirEntropy],
          ["Entropy condition",allowed?"Nonnegative":"Negative"],
          ["Combined feasibility",balanced&&allowed?"Passes necessary conditions":"Fails a necessary condition"]],
        note:"The entropy readout for an energy-unbalanced proposal is only a calculation on the listed hypothetical transfers. Passing both necessary conditions does not establish the existence, rate, or practicality of a device.",
        plots:[stackChart([{amounts:[qh,0],color:gold},{amounts:[0,qc],color:blue},{amounts:[0,work],color:crimson}],
          2,Math.max(qh,qc+work),"Budget index (see key)","Energy (J)")],
        rows:[["Energy balance",result.residual,"Zero"],["Proposed reservoir entropy change",result.reservoirEntropy,"Nonnegative"]]
      };
    }
  }
};
