// The rainy window already offsets its texture in GLSL. Other windows use
// the same direction of travel on the photo alone. The slight perspective
// shift lets opposite edges move at different rates without a second canvas.
export function trackEntrance(photo) {
    if (navigator.connection?.saveData) return;
    const host = photo.closest('.window');
    const media = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, last = 0;
    // The first pointer move after Resume can precede the observer's first delivery.
    let visible = host.getBoundingClientRect().bottom > 0;
    function render(now) {
        const dt = last ? Math.min(64, now - last) : 16;
        const ease = 1 - Math.exp(-dt / (tx || ty ? 128 : 235));
        last = now;
        x += (tx - x) * ease;
        y += (ty - y) * ease;
        if (Math.abs(tx-x) + Math.abs(ty-y) < .002) {
            x = tx; y = ty;
            last = frame = 0;
        } else frame = requestAnimationFrame(render);
        photo.style.transform = x || y
            ? `translate3d(${-x*.88}%,${-y*.74}%,0) perspective(145vw) rotateY(${x*.58}deg) rotateX(${-y*.38}deg) scale(1.032)`
            : '';
    }
    function aim(a,b) {
        tx = a; ty = b;
        if (!frame && (tx !== x || ty !== y)) frame = requestAnimationFrame(render);
    }
    function move(e) {
        if (!visible || !media.matches || document.hidden || e.pointerType === 'touch') return;
        const box = host.getBoundingClientRect();
        const position = n => Math.min(1, Math.max(-1, n*2 - 1));
        aim(position((e.clientX-box.left)/box.width),position((e.clientY-box.top)/box.height));
    }
    function leave() { aim(0,0); }
    function reset() {
        cancelAnimationFrame(frame);
        frame = last = x = y = tx = ty = 0;
        photo.style.removeProperty('transform');
    }
    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= .1;
        if (!visible) reset();
    }, { threshold:[0,.1] });
    observer.observe(host);
    media.addEventListener('change', reset);
    document.addEventListener('visibilitychange', reset);
    host.addEventListener('pointermove',move,{passive:true});
    host.addEventListener('pointerleave',leave);
    host.addEventListener('pointercancel',leave);
    return () => {
        observer.disconnect();
        media.removeEventListener('change', reset);
        document.removeEventListener('visibilitychange', reset);
        host.removeEventListener('pointermove',move);
        host.removeEventListener('pointerleave',leave);
        host.removeEventListener('pointercancel',leave);
        reset();
    };
}
