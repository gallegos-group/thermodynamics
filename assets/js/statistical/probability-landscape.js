import { colors, number } from "./ui.js";
import { entropy } from "./thermal-models.js";
import { constrainedProbabilities } from "./variational-models.js";

export function triangleChart(figure,title,description) {
  figure.classList.add("experiment-chart","probability-landscape");
  figure.innerHTML = '<figcaption><strong>'+title+'</strong> · '+description+'</figcaption><canvas aria-hidden="true"></canvas>';
  const canvas=figure.querySelector("canvas");
  const ctx=canvas.getContext("2d");
  let model;
  function draw() {
    const {width,height}=canvas.getBoundingClientRect();
    if(!ctx||!model||width<1||height<1) return;
    const scale=window.devicePixelRatio||1;
    canvas.width=Math.round(width*scale);
    canvas.height=Math.round(height*scale);
    ctx.scale(scale,scale);
    const left=57,right=width-23,top=45,bottom=height-40;
    const x=p=>left+2*p*(right-left);
    const y=p=>bottom-3*p*(bottom-top);
    const triangle=()=>{
      ctx.beginPath();
      ctx.moveTo(left,bottom);ctx.lineTo(right,bottom);ctx.lineTo(left,top);ctx.closePath();
    };
    const tint=h=>"rgba(140,11,66,"+(.06+.83*h/model.max)+")";
    ctx.save();
    triangle();
    ctx.clip();
    const steps=64;
    for(let i=0;i<steps;i++)for(let j=0;j<steps-i;j++){
      const a=(j+.5)/steps;
      const b=Math.min(1,(i+.5)/(steps-j-.5));
      const h=entropy(constrainedProbabilities(a,b));
      ctx.fillStyle=tint(h);
      ctx.fillRect(x(i/(2*steps)),y((j+1)/(3*steps)),(right-left)/steps+.45,(bottom-top)/steps+.45);
    }
    ctx.restore();
    ctx.strokeStyle="#5b6170";
    ctx.lineWidth=1.5;
    triangle();ctx.stroke();
    ctx.font="12px system-ui, sans-serif";
    ctx.fillStyle="#1d2230";
    ctx.textAlign="center";
    for(const [i,label] of [[0,"0"],[.25,"0.25"],[.5,"0.50"]]) ctx.fillText(label,x(i),bottom+15);
    ctx.fillText("p₂",(left+right)/2,height-6);
    ctx.textAlign="right";
    for(const [i,label] of [[0,"0"],[1/6,"1/6"],[1/3,"1/3"]]) ctx.fillText(label,left-7,y(i)+4);
    ctx.fillText("p₃",left-9,top-9);
    ctx.textAlign="left";
    ctx.fillText("H (nats)",left,17);
    const gradient=ctx.createLinearGradient(left+60,0,right-44,0);
    gradient.addColorStop(0,tint(0));gradient.addColorStop(1,tint(model.max));
    ctx.fillStyle=gradient;ctx.fillRect(left+61,7,right-left-106,12);
    ctx.fillStyle="#1d2230";ctx.fillText(number(model.max),right-39,17);

    const [p2,p3]=model.optimum;
    ctx.fillStyle="#fff";ctx.strokeStyle="#1d2230";
    ctx.fillRect(x(p2)-5,y(p3)-5,10,10);ctx.strokeRect(x(p2)-5,y(p3)-5,10,10);
    const [q2,q3]=model.selected;
    ctx.fillStyle=colors.gold;
    ctx.strokeStyle="#fff";
    ctx.beginPath();ctx.arc(x(q2),y(q3),4,0,2*Math.PI);ctx.fill();ctx.stroke();
  }
  new ResizeObserver(draw).observe(figure);
  return data=>{model=data;draw();};
}
