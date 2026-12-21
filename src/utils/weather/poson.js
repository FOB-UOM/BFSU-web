import { haze } from './haze';
export default function poson(c,p) {
    const mist=haze(c,p,false);
    let lights=[];
    return {
        mist:true,
        resize(w,h,d) {
            lights=Array.from({length:Math.ceil(30*d)},(_,i)=>lights[i] || [Math.random(),Math.random(),Math.random()*7]);
        },
        draw(t,dt,w,h) {
            mist(t,dt,w,h);
            c.save();
            c.strokeStyle='#fff5ce';
            for(const [u,v,a] of lights) {
                const x=w*u+17*Math.sin(a+t*.47), y=h*(.85-v*.4)+17*Math.cos(t*.66+a);
                const focus=Math.max(0,1-Math.hypot(x-p.x,y-p.y)/185)*p.push;
                const distance = ((x/w-.5)*3)**2 + ((y/h-.5)*4.5)**2;
                c.globalAlpha=Math.min(1,.32+.28*Math.cos(a+t*1.77)+focus)*Math.min(1,.25+distance);
                c.beginPath();
                c.ellipse(x,y,1+2*focus,1+focus,0,0,Math.PI*2);
                c.stroke();
            }
            if (p.push>.03 && p.y>h*.64) {
                c.globalAlpha=Math.min(.45,p.push*.5);
                c.beginPath();
                c.ellipse(p.x,p.y,60/(1+p.push),11/(1+p.push),0,0,Math.PI*2);
                c.stroke();
            }
            c.restore();
        }
    };
}
