// Shared clock for festival layers. Every renderer works in CSS pixels.
export function startLayer(canvas, create) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw Error('Canvas unavailable');
    const host = canvas.parentElement;
    const small = matchMedia('(pointer: coarse)').matches || navigator.deviceMemory <= 4;
    const pointer = { x:-1000, y:-1000, push:0 };
    const scene = create(ctx, pointer);
    let interval = small ? 31 : 15;
    // Diffuse mist does not need the sampling density of the petal edges.
    const budget = (small ? 440000 : 1100000) * (scene.mist ? .57 : 1);
    let w, h, frame, last, active, t = 0, samples = 0, cost = 0, quality = 1;
    function resize() {
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(budget / (w*h || 1))) * quality;
        canvas.width = Math.round(w*scale);
        canvas.height = Math.round(h*scale);
        ctx.setTransform(scale,0,0,scale,0,0);
        scene.resize(w,h,Math.min(1,w*h/930000+.25)*quality);
    }
    function move(e) {
        if (!active) return;
        const rect = host.getBoundingClientRect();
        pointer.x = e.clientX-rect.left;
        pointer.y = e.clientY-rect.top;
        pointer.push = e.type === 'pointerdown' ? 2.5 : 1;
    }
    function tick(now) {
        const ms = now-last;
        if (ms >= interval && w && h) {
            const dt = Math.min(ms,65)/1000;
            last = now;
            t += dt;
            pointer.push *= Math.exp(-dt*2.9);
            ctx.clearRect(0,0,w,h);
            scene.draw(t,dt,w,h);
            if (ms < 200 && quality > .66) {
                cost += ms;
                if (++samples === 24) {
                    const mean = cost/samples;
                    if (mean > (interval === 31 ? 39 : 23)) {
                        // Avoid a repeating short/long cadence on an overloaded device.
                        if (mean > 28) interval = 31;
                        quality *= .8;
                        resize();
                    }
                    samples = cost = 0;
                }
            }
        }
        frame = requestAnimationFrame(tick);
    }
    const bounds = new ResizeObserver(resize);
    bounds.observe(canvas);
    host.addEventListener('pointermove',move,{passive:true});
    host.addEventListener('pointerdown',move,{passive:true});
    function stop() { active=false; cancelAnimationFrame(frame); }
    return {
        start() {
            if (active) return;
            active=true;
            last=performance.now();
            frame=requestAnimationFrame(tick);
        },
        stop,
        destroy() {
            stop();
            bounds.disconnect();
            host.removeEventListener('pointermove',move);
            host.removeEventListener('pointerdown',move);
            canvas.width = canvas.height = 0;
        }
    };
}
