import { haze } from './haze';
export default function halloween(c,p) {
    const fog=haze(c,p,true);
    let flight=0;
    return {
        mist:true,
        resize(){},
        draw(t,dt,w,h) {
            fog(t,dt,w,h);
            flight+=dt*(1+p.push*.32);
            for(let i=0;i<6;i++) {
                const progress=(flight*.066+i*.038)%1;
                const x=(progress*1.55-.26)*w;
                if(x< -40 || x>w+40) continue;
                const y=h*(.21+.045*Math.sin(t*.87+i)+.017*Math.cos(t*2+i));
                const avoid=Math.max(0,1-Math.hypot(x-p.x,y-p.y)/170)*p.push;
                const wing=8*Math.sin(t*13+i*2.7);
                const scale=.47+.33*Math.cos(i*4);
                c.save();
                c.translate(x,y-35*avoid);
                c.rotate(.3*Math.sin(t+i));
                c.scale(scale,scale);
                c.fillStyle='#0b0b1de0';
                for(const s of [-1,1]) {
                    c.beginPath();
                    c.moveTo(0,-2);
                    c.quadraticCurveTo(s*7,-5+wing,s*17,wing);
                    c.quadraticCurveTo(s*10,wing*.45,s*9,4+wing*.5);
                    c.quadraticCurveTo(s*5,0,s*3,5);
                    c.lineTo(0,3);
                    c.fill();
                }
                c.restore();
            }
        }
    };
}
