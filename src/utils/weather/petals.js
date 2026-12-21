export function petals(c, pointer, rose) {
    const petal = new Path2D(rose
        ? 'M-9 -3 Q-1 -10 5 -5 Q14 -2 4 5 Q-8 10 -9 -3'
        : 'M-10 4 Q-4 -9 10 -4 Q6 4 -10 4');
    const heart = new Path2D('M0 9 C-22 -5 -6 -14 0 -5 C6 -14 22 -5 0 9');
    const silk = c.createLinearGradient(-8,-6,7,6);
    const colors = rose ? ['#fff0ed','#f495a6','#ba395e'] : ['#ffcb64','#fe5727','#bc2515'];
    colors.forEach((color,i)=>silk.addColorStop(i*.5,color));
    let items=[], width, height;
    return {
        resize(w,h,density) {
            const preserve = width===w && height===h;
            width=w;
            height=h;
            items=Array.from({length:Math.ceil((rose ? 46 : 57)*density)},(_,i)=>
                preserve && items[i] ? items[i] : {
                    x:Math.random()*w, y:Math.random()*h, a:Math.random()*6.28,
                    size:.24+Math.random()**2*.79, heart:rose && i%8===0, vx:0, vy:0
                });
        },
        draw(t,dt,w,h) {
            for (const f of items) {
                const dx=f.x-pointer.x, dy=f.y-pointer.y;
                const kick=Math.max(0,1-(dx*dx+dy*dy)/22600)*pointer.push;
                const sway=Math.sin(t*1.43+f.a);
                f.vx+=(dx*kick*4-f.vx)*dt*3;
                f.vy+=(dy*kick*4-f.vy)*dt*3;
                f.x += (f.vx+sway*27+Math.cos(t*.53)*12+(rose?3:34))*dt;
                f.y += (f.vy+(f.heart?-1:1)*(21+49*f.size)+7*sway)*dt;
                if (f.y>h+18 || f.y< -18) { f.y=f.y>h? -16:h+16; f.x=Math.random()*w; }
                if (f.x>w+18) f.x=-18;
                if (f.x< -18) f.x=w+18;
                c.save();
                c.translate(f.x,f.y);
                c.rotate(f.heart ? sway*.27 : f.a+t*1.28+sway);
                c.scale(f.size,f.size*(f.heart ? 1 : Math.sin(t*2+f.a)));
                c.fillStyle=silk;
                c.globalAlpha=f.heart ? .29:.53+.36*f.size;
                const distance = ((f.x/w-.5)*3)**2 + ((f.y/h-.5)*4.5)**2;
                c.globalAlpha*=Math.min(1,.25+distance);
                c.fill(f.heart ? heart : petal);
                if (f.heart) {
                    c.strokeStyle='#ffe5e8';
                    c.globalAlpha*=1.8;
                    c.stroke(heart);
                }
                c.restore();
            }
        }
    };
}
