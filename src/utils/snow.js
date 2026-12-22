// Pre-render branchlets and soft focus once. Distant grains are only a
// couple of pixels on screen, so drawing those doesn't need a rotation.
function crystal(blur, tint) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 48;
    const ctx = tile.getContext('2d');
    ctx.translate(24, 24);
    if (blur) ctx.filter = 'blur(' + blur + 'px)';
    ctx.fillStyle = ctx.strokeStyle = tint;
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let arm=0; arm<6; arm++) {
        ctx.rotate(Math.PI/3);
        const r = 10 + Math.random()*6;
        ctx.moveTo(0,0);
        ctx.lineTo(r,0);
        for (const side of [-1,1]) {
            ctx.moveTo(r*.46,0);
            ctx.lineTo(r*.74, side*(2+Math.random()*3));
        }
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0,0,7,5,0,0,Math.PI*2);
    ctx.fill();
    return tile;
}

const sizes = [4.8, 8.6, 13.8, 21, 46];
const opacity = [.68, .91, .9, .8, .5];

export function snowfall(node, area) {
    const ctx = node.getContext('2d', { alpha: true });
    if (!ctx) throw Error('Canvas unavailable');
    const hero = area === 'hero';
    const host = node.parentElement;
    const button = hero && host.querySelector('.discover');
    const low = navigator.deviceMemory <= 4 || matchMedia('(pointer: coarse)').matches;
    const interval = !hero || low ? 1000/30 : 1000/60;
    const layers = [0, .45, .8, 2.75, 5.8].map(blur => [
        crystal(blur, '#fffdf6'), crystal(blur, '#e1efff'), crystal(blur, '#fff7e4')
    ]);
    let width, height, ratio, last, frame, running = false, time = 0;
    let flakes = [], quality = 1, samples = 0, total = 0;
    let cursorX = -300, cursorY = -300, gust = 0;
    let rim = null, captionY = 0, linksY = 0;
    let nextWind = 2 + Math.random()*3, strength = 0, wind = 0;
    const drift = new Float32Array(32);

    function measure() {
        if (!button) return;
        const box = button.getBoundingClientRect();
        const origin = node.getBoundingClientRect();
        const caption = host.querySelector('.window-copy p').getBoundingClientRect();
        captionY = caption.top-origin.top+caption.height/2;
        const social = host.querySelector('.hero-socials').getBoundingClientRect();
        linksY = social.top-origin.top+social.height/2;
        rim = { x: box.left-origin.left+10, y: box.top-origin.top, w: box.width-20, h:box.height };
    }
    function spawn(f, initial) {
        const depth = Math.random();
        const layer = depth < .39 ? 0 : depth < .73 ? 1 : depth < .9 ? 2 : depth < .976 ? 3 : 4;
        const speed = (26 + depth*depth*127) * (.71 + Math.random()*.53);
        f.x = Math.random()*width;
        // The far field disappears into the snowy courtyard. Only flakes
        // close to the pane cross the full height of the frame.
        f.floor = hero && depth < .62 ? height*(.63+depth*.5+Math.random()*.11) : height+28;
        f.y = initial ? Math.random()*f.floor : -26;
        f.layer = layer;
        f.size = sizes[layer] * (.61 + Math.random()*.67) * (area === 'header' ? .78 : 1);
        f.alpha = opacity[layer] * (.6 + Math.random()*.4);
        f.tile = layers[layer][Math.floor(Math.random()*3)];
        f.depth = depth;
        f.terminal = speed;
        f.vy = speed * (initial ? 1 : .75);
        f.vx = 0;
        f.spin = (Math.random()-.5)*3.4;
        f.phase = Math.random()*Math.PI*2;
    }
    function resize() {
        const sameSize = width === node.clientWidth && height === node.clientHeight;
        width = node.clientWidth;
        height = node.clientHeight;
        if (!width || !height) return;
        const budget = low ? 510000 : 1450000;
        ratio = Math.min(devicePixelRatio, 1.6, Math.sqrt(budget/(width*height)))*quality;
        node.width = Math.round(width*ratio);
        node.height = Math.round(height*ratio);
        const target = Math.min(low ? 156 : 465, width*height / (hero ? 2370 : 5950));
        const count = Math.ceil(target*quality);
        flakes = Array.from({ length: count }, (_,i) => {
            if (sameSize && flakes[i]) return flakes[i];
            const f = {};
            spawn(f, true);
            return f;
        });
        measure();
    }
    function pointer(e) {
        if (!running) return;
        const box = node.getBoundingClientRect();
        cursorX = e.clientX - box.left;
        cursorY = e.clientY - box.top;
        const press = e.type === 'pointerdown';
        gust = press ? 2.6 : Math.max(1, gust);
        if (press && button?.contains(e.target)) {
            drift.fill(0);
            for (const f of flakes.slice(0, 12)) {
                f.x = rim.x + Math.random()*rim.w;
                f.y = rim.y - 2;
                f.vy = -35 - Math.random()*80;
                f.vx = (Math.random()-.5)*150;
            }
        }
    }
    function paint(dt) {
        time += dt;
        gust *= Math.exp(-dt*3.3);
        ctx.resetTransform();
        ctx.clearRect(0, 0, node.width, node.height);
        if (time >= nextWind) {
            strength = (Math.random() < .5 ? -1 : 1)*(26 + 26*Math.random());
            nextWind = time + 5 + Math.random()*9;
        }
        wind += (strength-wind)*dt*1.7;
        strength *= Math.exp(-dt*.79);
        const breeze = wind + 14*Math.sin(time*.39) + 6*Math.sin(time*1.07+.81);
        const half = width*.5;
        const center = rim ? rim.y + rim.h*.5 : 0;
        const reach = rim ? Math.max(118,rim.w*.56) : 0;
        ctx.setTransform(ratio,0,0,ratio,0,0);
        for (const f of flakes) {
            const sway = Math.sin(f.phase + time*1.54 + f.y*.005);
            const flow = breeze + 14*sway + 7*Math.sin(time*.76+f.x*.007+f.y*.009);
            f.vx += (flow*(.36+f.depth*1.25) - f.vx)*dt*(1.2+f.depth);
            f.vy += (f.terminal-f.vy)*dt*3.4;
            if (gust > .02) {
                const dx = f.x-cursorX, dy = f.y-cursorY;
                const force = Math.max(0, 1-(dx*dx+dy*dy)/16400)*gust*dt*(2+10*f.depth);
                f.vx += dx*force;
                f.vy += dy*force*.6;
            }
            f.x += f.vx*dt;
            const before = f.y;
            f.y += (f.vy + 5*sway)*dt;
            if (f.x < -28) f.x += width+56;
            if (f.x > width+28) f.x -= width+56;
            if (rim && f.depth < .86 && before < rim.y && f.y >= rim.y &&
                f.x >= rim.x && f.x < rim.x+rim.w) {
                const i = Math.floor((f.x-rim.x)/rim.w * drift.length);
                drift[i] = Math.min(4, drift[i]+f.size*.19);
                spawn(f, false);
            }
            if (f.y > f.floor) spawn(f, false);
            // Thin out flakes over the type without compositing a full-screen mask.
            const distance = ((f.x/width-.5)*3)**2 + ((f.y/height-.5)*4.5)**2;
            let coverage = hero ? Math.min(1,.3+distance) : 1;
            if (f.floor < height) coverage *= Math.min(1,(f.floor-f.y)/28);
            if (rim) {
                // Fade bright crystals before crossing small letters, then let
                // them brighten again. Keep the ridge of snow on the rim.
                const dx = Math.max(0, Math.abs(f.x-half)-reach);
                const dy = Math.min(Math.abs(f.y-captionY), Math.abs(f.y-center),Math.abs(f.y-linksY));
                coverage *= Math.min(1, .14+(dx*dx+dy*dy)/2400);
            }
            ctx.globalAlpha = coverage*f.alpha*(.85+.15*sway);
            if (f.layer < 2) {
                ctx.drawImage(f.tile,f.x-f.size/2,f.y-f.size/2,f.size,f.size);
            } else {
                const yaw = f.phase + time*f.spin + sway*.63;
                const c = Math.cos(yaw)*ratio, s = Math.sin(yaw)*ratio;
                const tilt = .71 + .25*Math.sin(1.5*yaw);
                ctx.setTransform(c,s,-s*tilt,c*tilt,f.x*ratio,f.y*ratio);
                ctx.drawImage(f.tile,-f.size/2,-f.size/2,f.size,f.size);
                ctx.setTransform(ratio,0,0,ratio,0,0);
            }
        }
        if (rim) {
            ctx.setTransform(ratio,0,0,ratio,0,0);
            ctx.globalAlpha = .87;
            const step = rim.w/drift.length;
            for (let i=0; i<drift.length; i++) {
                drift[i] *= 1-dt*.018;
                if (drift[i] < .25) continue;
                ctx.drawImage(layers[1][0], rim.x+(i-1)*step, rim.y-1-2*drift[i], step*3, drift[i]*4);
            }
        }
        ctx.globalAlpha = 1;
    }
    function tick(now) {
        const elapsed = now-last;
        if (elapsed >= interval-.8) {
            if (elapsed < 250 && quality > .65) {
                total += elapsed;
                if (++samples >= 48) {
                    if (total/samples > interval*1.55) {
                        quality *= .8;
                        resize();
                    }
                    total = samples = 0;
                }
            }
            paint(Math.min(elapsed/1000,.065));
            last = now;
        }
        frame = requestAnimationFrame(tick);
    }
    const bounds = new ResizeObserver(resize);
    bounds.observe(node);
    if (button) {
        bounds.observe(button);
        button.addEventListener('animationend', measure);
    }
    host.addEventListener('pointermove', pointer, { passive:true });
    host.addEventListener('pointerdown', pointer, { passive:true });
    function stop() {
        running = false;
        cancelAnimationFrame(frame);
    }
    return {
        start() {
            if (running) return;
            running = true;
            last = performance.now();
            frame = requestAnimationFrame(tick);
        },
        stop,
        destroy() {
            stop();
            bounds.disconnect();
            if (button) button.removeEventListener('animationend', measure);
            host.removeEventListener('pointermove', pointer);
            host.removeEventListener('pointerdown', pointer);
            node.width = node.height = 0;
        }
    };
}
