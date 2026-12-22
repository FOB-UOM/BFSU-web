// A handful of irregular ice grains is rasterised once. The foreground
// flakes are already out of focus, avoiding a blur pass on every frame.
function crystal(blur, tint) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 40;
    const ctx = tile.getContext('2d');
    ctx.translate(20, 20);
    if (blur) ctx.filter = 'blur(' + blur + 'px)';
    ctx.fillStyle = tint;
    ctx.beginPath();
    for (let i = 0; i < 18; i++) {
        const a = i * Math.PI / 9;
        const r = (i % 3 ? 8 : 14) * (.7 + Math.random() * .55);
        ctx.lineTo(Math.cos(a)*r, Math.sin(a)*r*.81);
    }
    ctx.closePath();
    ctx.fill();
    return tile;
}

export function snowfall(node, area) {
    const ctx = node.getContext('2d', { alpha: true });
    if (!ctx) throw Error('Canvas unavailable');
    const hero = area === 'hero';
    const host = node.parentElement;
    const button = hero && host.querySelector('.discover');
    const low = navigator.deviceMemory <= 4 || matchMedia('(pointer: coarse)').matches;
    const interval = !hero || low ? 1000/30 : 1000/60;
    const layers = [0, .6, 1.6, 4.8].map(blur => [
        crystal(blur, '#fffdf6'), crystal(blur, '#e1efff'), crystal(blur, '#fff7e4')
    ]);
    let width, height, ratio, last, frame, running = false, time = 0;
    let flakes = [], quality = 1, samples = 0, total = 0;
    let cursorX = -300, cursorY = -300, gust = 0;
    let rim = null, captionY = 0;
    const drift = new Float32Array(32);

    function measure() {
        if (!button) return;
        const box = button.getBoundingClientRect();
        const origin = node.getBoundingClientRect();
        const caption = host.querySelector('.window-copy p').getBoundingClientRect();
        captionY = caption.top-origin.top+caption.height/2;
        rim = { x: box.left-origin.left+10, y: box.top-origin.top, w: box.width-20, h:box.height };
    }
    function spawn(f, initial) {
        const depth = Math.random();
        const layer = depth < .47 ? 0 : depth < .82 ? 1 : depth < .964 ? 2 : 3;
        const speed = (26 + depth*depth*127) * (.71 + Math.random()*.53);
        f.x = Math.random()*width;
        f.y = initial ? Math.random()*height : -18;
        f.size = [4.5, 8.6, 14, 34][layer] * (.61 + Math.random()*.67) * (area === 'header' ? .78 : 1);
        f.alpha = [.66, .88, .72, .52][layer] * (.6 + Math.random()*.4);
        f.tile = layers[layer][Math.floor(Math.random()*3)];
        f.depth = depth;
        f.terminal = speed;
        f.vy = speed * (initial ? 1 : .75);
        f.vx = 0;
        f.spin = (Math.random()-.5)*4;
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
        const wind = 19*Math.sin(time*.41) + 9*Math.sin(time*1.07+.81);
        for (const f of flakes) {
            const sway = Math.sin(f.phase + time*1.54 + f.y*.005);
            const yaw = f.phase + time*f.spin + sway*.63;
            f.vx += ((wind + 14*sway)*(.48+f.depth) - f.vx)*dt*2;
            f.vy += (f.terminal-f.vy)*dt*3.4;
            if (gust > .02) {
                const dx = f.x-cursorX, dy = f.y-cursorY;
                const force = Math.max(0, 1-(dx*dx+dy*dy)/17200)*gust*dt*9;
                f.vx += dx*force;
                f.vy += dy*force*.6;
            }
            f.x += f.vx*dt;
            const before = f.y;
            f.y += (f.vy + 5*sway)*dt;
            if (f.x < -18) f.x += width+36;
            if (f.x > width+18) f.x -= width+36;
            if (rim && f.depth < .86 && before < rim.y && f.y >= rim.y &&
                f.x >= rim.x && f.x < rim.x+rim.w) {
                const i = Math.floor((f.x-rim.x)/rim.w * drift.length);
                drift[i] = Math.min(4, drift[i]+f.size*.19);
                spawn(f, false);
            }
            if (f.y > height+18) spawn(f, false);
            const c = Math.cos(yaw)*ratio, s = Math.sin(yaw)*ratio;
            const tilt = .72 + .24*Math.sin(1.5*yaw);
            ctx.setTransform(c, s, -s*tilt, c*tilt, f.x*ratio, f.y*ratio);
            // Thin out flakes over the type without compositing a full-screen mask.
            const distance = ((f.x/width-.5)*3)**2 + ((f.y/height-.5)*4.5)**2;
            let coverage = hero ? Math.min(1,.3+distance) : 1;
            if (rim) {
                // Fade bright crystals before crossing small letters, then let
                // them brighten again. Keep the ridge of snow on the rim.
                const dx = Math.max(0, Math.abs(f.x-width/2)-Math.max(118,rim.w*.56));
                const dy = Math.min(Math.abs(f.y-captionY), Math.abs(f.y-rim.y-rim.h/2));
                coverage *= Math.min(1, .14+(dx*dx+dy*dy)/2400);
            }
            ctx.globalAlpha = coverage*f.alpha*(.85+.15*sway);
            ctx.drawImage(f.tile, -f.size/2, -f.size/2, f.size, f.size);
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
