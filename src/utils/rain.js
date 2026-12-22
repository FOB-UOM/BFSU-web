// One full-screen pass. The red channel is surface height, green is cleared fog.
// All coordinates run top to bottom so pointer and photograph align at any crop.
const vertex = `#version 300 es
out vec2 uv;
void main(){
    vec2 xy = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    uv = xy;
    gl_Position = vec4(xy.x * 2. - 1., 1. - xy.y * 2., 0., 1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D campus, field;
uniform vec2 pixel, crop, offset;
uniform float daylight;
in vec2 uv;
out vec4 color;
float heightAt(vec2 stepUV){ return texture(field, uv+stepUV).r; }
void main() {
    vec3 film = texture(field,uv).rgb;
    vec2 p = (uv-.5)*crop+.5;
    // The paving and nearest piers move more than the distant doors.
    vec2 fromDoor = (p-vec2(.49,.58))*vec2(1.65,1.);
    float nearPlane = smoothstep(.003,.34,dot(fromDoor,fromDoor));
    p += offset * (.45+.55*nearPlane);
    // The blue channel is fixed micro-condensation. Cleared paths expose
    // the sharp mip level and keep small beads away until the glass fogs up.
    float mist = 1.-film.g;
    float grain = film.b * mist;
    float focus = mist * (1.38 - .68*nearPlane + .15*fromDoor.y + .55*grain);
    vec3 c = textureLod(campus,p,focus).rgb;
    vec3 sky = mix(vec3(.7,.81,1.),vec3(1.,.99,.93),daylight);
    c = mix(c,sky,mist*(mix(.015,.037,daylight)+.18*grain));
    if (film.r > .012) {
        vec2 slope = vec2(heightAt(vec2(-pixel.x,0.))-heightAt(vec2(pixel.x,0.)),
                          heightAt(vec2(0.,-pixel.y))-heightAt(vec2(0.,pixel.y)));
        vec3 n = normalize(vec3(slope*3.1,.88));
        vec3 ray = refract(vec3(0.,0.,-1.),n,1./1.333);
        vec2 bent = ray.xy * vec2(.29,.5) * (.43+.58*film.r+.15*nearPlane);
        vec3 lens = textureLod(campus,clamp(p+bent,0.,1.),.28).rgb;
        // Two integer specular lobes for the cool evening and diffuse morning.
        float g = max(0.,dot(n,vec3(-.298,.675,.675)));
        g *= g; g *= g; g *= g; g *= g;
        float glint = mix(g*g,g,daylight);
        float edge = smoothstep(.05,.55,film.r);
        vec3 water = lens * (.55+.53*edge);
        // Warm reflections from the windows are most visible at dusk.
        water += vec3(.32,.16,.045)*(1.-daylight)*max(0.,lens.r-lens.b)*edge;
        water += sky * (glint * mix(.94,.64,daylight) + .27*smoothstep(.35,.9,-n.y)*edge);
        c = mix(c,water,smoothstep(.018,.23,film.r));
    }
    color = vec4(c,1.);
}`;

function pipeline(gl, img, day) {
    const program = gl.createProgram();
    for (const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        gl.attachShader(program,shader);
        gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        throw Error('Rain shader unavailable');
    }
    gl.useProgram(program);
    const uniform = name => gl.getUniformLocation(program,name);
    const textures = ['campus','field'].map((name,i) => {
        const texture = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0+i);
        gl.bindTexture(gl.TEXTURE_2D,texture);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR);
        gl.uniform1i(uniform(name),i);
        if (!i) {
            gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
            gl.generateMipmap(gl.TEXTURE_2D);
        }
        return texture;
    });
    gl.uniform1f(uniform('daylight'), day ? 1 : 0);
    const offset = uniform('offset'), crop = uniform('crop'), pixel = uniform('pixel');
    return {
        resize(w,h,map) {
            gl.viewport(0,0,w,h);
            const ratio = (w/h) / (img.naturalWidth/img.naturalHeight);
            gl.uniform2f(crop,.974*Math.min(1,ratio),.974*Math.min(1,1/ratio));
            gl.uniform2f(pixel,1/map.width,1/map.height);
            gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,map.width,map.height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
        },
        draw(map,x,y) {
            gl.uniform2f(offset,x*.009,y*.009);
            gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,map);
            gl.drawArrays(gl.TRIANGLES,0,3);
        },
        dispose() {
            textures.forEach(t=>gl.deleteTexture(t));
            gl.deleteProgram(program);
        }
    };
}

// Baked spherical caps keep the simulation independent of display resolution.
function brush(rgb, stops) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const fill = ctx.createRadialGradient(32,32,0,32,32,32);
    for (const [at,alpha] of stops) fill.addColorStop(at,'rgba('+rgb+','+alpha+')');
    ctx.fillStyle = fill;
    ctx.fillRect(0,0,64,64);
    return canvas;
}

export function createWindow(canvas, img, onLoss, day = false) {
    const gl = canvas.getContext('webgl2',{ antialias:false, depth:false, alpha:false, powerPreference:'low-power' });
    if (!gl) return null;
    const renderer = pipeline(gl,img,day);
    const map = document.createElement('canvas');
    const fog = document.createElement('canvas');
    const dew = document.createElement('canvas');
    const specks = dew.getContext('2d',{alpha:false,willReadFrequently:true});
    const ctx = map.getContext('2d',{alpha:false,willReadFrequently:true});
    const trail = fog.getContext('2d',{willReadFrequently:true});
    const cap = brush('255,0,0',[[0,1],[.4,.87],[.75,.56],[.91,.32],[1,0]]);
    const wipe = brush('0,255,0',[[0,1],[.6,.85],[1,0]]);
    const fine = brush('0,0,255',[[0,.9],[.45,.58],[1,0]]);
    let budget = navigator.deviceMemory <= 4 ? 780000 : 1350000;
    let interval = 15, sampleTime = 0, samples = 0, elapsed = 0, lateFrames = 0;
    let drops = [], w, h, frame, last = 0, visible = false, paused = false;
    let x = 0, y = 0, tx = 0, ty = 0, previous = null;
    // The lip diverts running beads toward the two shoulders of the link.
    const lip = canvas.parentElement.querySelector('.discover');
    let edge;
    function locate() {
        if (!lip || !w) return;
        const box = lip.getBoundingClientRect(), pane = canvas.getBoundingClientRect();
        edge = {
            x: (box.left + box.width/2 - pane.left)*w/pane.width,
            y: (box.top - pane.top)*h/pane.height,
            half: box.width*w/(2*pane.width),
            r: 11*w/pane.width
        };
    }
    const random = Math.random;
    const bead = (x,y,r,v=0) => ({x,y,r,v,drift:random()*6,aspect:.96+random()*.35, pin:5.3+random()*1.5, next:0});
    function resize() {
        const width = canvas.clientWidth, height = canvas.clientHeight;
        if (!width || !height) return;
        const scale = Math.min(devicePixelRatio,1.35,Math.sqrt(budget/(width*height)));
        if (w && canvas.width === Math.round(width*scale) && canvas.height === Math.round(height*scale)) {
            locate();
            return;
        }
        canvas.width = Math.round(width*scale);
        canvas.height = Math.round(height*scale);
        const oldW = w, oldH = h;
        w = dew.width = map.width = fog.width = Math.round(canvas.width*.74);
        h = dew.height = map.height = fog.height = Math.round(canvas.height*.74);
        renderer.resize(canvas.width,canvas.height,map);
        for (let i=0;i<w*h/105;i++) {
            const size=1.3+random()**2*2.5;
            specks.drawImage(fine,random()*w,random()*h,size,size);
        }
        if (oldW) {
            for (const d of drops) { d.x*=w/oldW; d.y*=h/oldH; }
            // Rebalance pinned droplets after a resolution step. Keep moving beads.
            const keep = Math.min(1,w*h/(oldW*oldH));
            if (keep<1) drops=drops.filter(d=>d.v || random()<keep);
            previous=null;
        } else {
            drops = Array.from({length:Math.ceil(w*h/1150)},() =>
                bead(random()*w,random()*h,1.15+random()**4*3.94));
            for (let i=0;i<7;i++) drops.push(bead(random()*w,random()*h,5+random()*4,30+random()*75));
        }
        locate();
        paint(0);
    }

    function paint(dt) {
        elapsed += dt;
        const response=1-Math.exp(-dt*3);
        x += (tx-x)*response;
        y += (ty-y)*response;
        const wind = 6*Math.sin(elapsed*.62)+3*Math.sin(elapsed*1.27);
        const rain = .84+.38*Math.sin(elapsed*.47)+.28*Math.sin(elapsed*1.7);
        // Keep the track mask transparent, including after long pauses.
        trail.globalCompositeOperation='destination-out';
        trail.fillStyle='rgba(0,0,0,'+(1-Math.exp(-dt*.39))+')';
        trail.fillRect(0,0,w,h);
        trail.globalCompositeOperation='source-over';
        const limit = Math.min(1260,Math.ceil(w*h/840));
        if (drops.length < limit && random()<dt*23*rain)
            drops.push(bead(random()*w,random()*h,1.3+random()**3*4));
        if (random()<dt*1.2*rain) drops.push(bead(random()*w,-6,5+random()*4,40));
        for (const d of drops) {
            if (d.r < 1) continue;
            if (!d.v && d.r<d.pin) {
                // Tiny beads evaporate. Larger pinned drops collect spray
                // until gravity overcomes their individual contact threshold.
                d.r += dt*(d.r<2.8 ? -.065 : .115*rain);
                continue;
            }
            d.v = Math.min(230,Math.max(4,d.v+dt*(d.r*23-88-.32*d.v)));
            const advance = dt*d.v;
            d.y += advance;
            d.x += dt*(wind+Math.sin(d.drift+d.y*.053)*10+random()*6-3);
            if (edge && d.y > edge.y-d.r && d.y < edge.y+edge.r) {
                const distance = Math.abs(d.x-edge.x);
                const curve = Math.max(0, distance-edge.half+edge.r);
                if (curve < edge.r) {
                    const top = edge.y + edge.r - Math.sqrt(edge.r**2-curve**2);
                    if (d.y+d.r > top && d.y < top+advance+1) {
                        d.x += Math.sign(d.x-edge.x || 1)*advance*.82;
                        d.y = top-d.r*.5;
                    }
                }
            }
            d.r -= dt*.25+advance*.007;
            for (const q of drops) {
                if (q===d || q.r<1 || Math.abs(q.y-d.y)>22) continue;
                if ((d.x-q.x)**2+(d.y-q.y)**2 < ((d.r+q.r)*.83)**2) {
                    const area=d.r*d.r+q.r*q.r;
                    d.x += (q.x-d.x)*q.r*q.r/area;
                    d.r = Math.min(11,Math.sqrt(area));
                    d.v = Math.min(230,d.v+q.r*3);
                    q.r=0;
                }
            }
            const breadth=d.r*(.92+.15*Math.sin(d.y*.16+d.drift));
            trail.drawImage(wipe,d.x-breadth,d.y-advance-2*d.r,2*breadth,3*d.r+advance);
            d.next-=advance;
            if (d.next<=0 && drops.length<limit+150) {
                drops.push(bead(d.x+random()*2-1,d.y-d.r*2,1+random()*1.4));
                d.next=4+random()*18;
            }
            if (d.r<4.5 || (d.r<6 && d.v>65 && random()<dt*.36)) {
                d.v=0;
                d.r=Math.min(5,d.r);
            }
        }
        ctx.globalCompositeOperation='source-over';
        ctx.drawImage(dew,0,0);
        ctx.globalCompositeOperation='lighter';
        ctx.drawImage(fog,0,0);
        let live = 0;
        for (const d of drops) {
            if (d.r<1 || d.y>=h+22 || d.x < -12 || d.x>=w+12) continue;
            drops[live++] = d;
            const ry=d.r*d.aspect*(1+d.v*.002);
            ctx.drawImage(cap,d.x-d.r,d.y-ry,2*d.r,2*ry);
        }
        drops.length = live;
        renderer.draw(map,x,y);
    }

    function tick(now) {
        if (now-last>=interval && w) {
            const delta = last ? now-last : 0;
            // A mix of 33 and 50 ms frames can still feel sluggish. Average
            // over a half-second or longer and ignore one-off tab stalls.
            if (delta > 0 && delta < 250) {
                sampleTime += delta;
                if (delta > (interval === 15 ? 23 : 38)) lateFrames++;
                if (++samples >= 20) {
                    const pixels = canvas.width*canvas.height;
                    const mean = sampleTime/samples;
                    const pressure = lateFrames/samples;
                    const slow = pressure > .22 || mean > (interval === 15 ? 21 : 36);
                    if (interval === 15 && (mean > 27 || (slow && pixels <= 690000))) interval = 31;
                    sampleTime=samples=lateFrames=0;
                    if (slow && pixels > 396000) {
                        budget = Math.max(380000,Math.floor(pixels*(mean > 30 ? .60 : .78)));
                        resize();
                        last=now;
                        frame=requestAnimationFrame(tick);
                        return;
                    }
                }
            }
            paint(Math.min(.065,delta/1000));
            last=now;
        }
        frame=requestAnimationFrame(tick);
    }
    function schedule() {
        cancelAnimationFrame(frame);
        last=sampleTime=samples=lateFrames=0;
        if (visible && !paused && !document.hidden) frame=requestAnimationFrame(tick);
    }
    const parent=canvas.parentElement;
    function pointer(e) {
        if (paused || !w || !visible || document.hidden) return;
        const rect=canvas.getBoundingClientRect();
        const px=(e.clientX-rect.left)*w/rect.width;
        const py=(e.clientY-rect.top)*h/rect.height;
        tx=2*px/w-1;
        ty=2*py/h-1;
        const radius=Math.min(90,w*.08);
        const [a,b]=previous || [px,py];
        const steps=Math.min(20,1+Math.floor(Math.hypot(px-a,py-b)/(radius*.38)));
        for (let i=1;i<=steps;i++) {
            const cx=a+(px-a)*i/steps, cy=b+(py-b)*i/steps;
            trail.drawImage(wipe,cx-radius,cy-radius,2*radius,2*radius);
        }
        // One swept disk clears the entire path without re-scanning every bead
        // at each interpolated brush position.
        const dx=px-a, dy=py-b, span=dx*dx+dy*dy || 1;
        for (const d of drops) {
            const u=Math.max(0,Math.min(1,((d.x-a)*dx+(d.y-b)*dy)/span));
            if ((d.x-a-u*dx)**2+(d.y-b-u*dy)**2 < (radius*.66)**2) d.r=0;
        }
        previous=[px,py];
    }
    function leave(){ tx=ty=0; previous=null; }
    const bounds=new ResizeObserver(resize);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting && entry.intersectionRatio > .09; schedule();},{threshold:[0,.09]});
    bounds.observe(canvas);
    lip?.addEventListener('animationend', locate);
    observer.observe(canvas);
    document.addEventListener('visibilitychange',schedule);
    parent.addEventListener('pointermove',pointer,{ passive:true });
    parent.addEventListener('pointerdown',pointer,{ passive:true });
    parent.addEventListener('pointercancel',leave);
    parent.addEventListener('pointerleave',leave);
    canvas.addEventListener('webglcontextlost',onLoss);
    return {
        pause(value) { paused=value; schedule(); },
        destroy() {
            lip?.removeEventListener('animationend', locate);
            bounds.disconnect();
            observer.disconnect();
            cancelAnimationFrame(frame);
            document.removeEventListener('visibilitychange',schedule);
            parent.removeEventListener('pointermove',pointer);
            parent.removeEventListener('pointerdown',pointer);
            parent.removeEventListener('pointercancel',leave);
            parent.removeEventListener('pointerleave',leave);
            canvas.removeEventListener('webglcontextlost',onLoss);
            renderer.dispose();
            // A theme change reuses this canvas. Release only detached contexts.
            queueMicrotask(() => {
                if (!canvas.isConnected) canvas.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
            });
        }
    };
}
