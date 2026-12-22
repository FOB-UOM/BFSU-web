// Low-lying fog is a collection of soft density fields cached once.
export function haze(c,p,cool) {
    const tile=document.createElement('canvas');
    tile.width=384; tile.height=112;
    const g=tile.getContext('2d');
    const tint=cool?'184,178,219':'225,242,255';
    for (let i=0;i<74;i++) {
        const x=50+Math.random()*284, y=43+Math.random()*26;
        const haze=g.createRadialGradient(x,y,0,x,y,42);
        haze.addColorStop(0,'rgba('+tint+',.085)');
        haze.addColorStop(1,'rgba('+tint+',0)');
        g.fillStyle=haze;
        g.fillRect(x-42,y-42,84,84);
    }
    let wake=0;
    return (t,dt,w,h)=>{
        wake+=((p.x/w-.5)*p.push-wake)*dt*2;
        c.save();
        for (let i=0;i<5;i++) {
            const x=w*(i*.32-.23+Math.sin(t*.17+i)*.13+wake*.23);
            c.globalAlpha=(cool ? .45:.26)*(.83+.17*Math.sin(t+i));
            c.drawImage(tile,x-w*.38,h*(.55+i*.066+.03*Math.sin(t*.32+i)),w*.95,h*.31);
        }
        c.restore();
    };
}
