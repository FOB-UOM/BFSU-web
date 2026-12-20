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
in vec2 uv;
out vec4 color;
float heightAt(vec2 stepUV){ return texture(field, uv+stepUV).r; }
void main() {
    vec2 film = texture(field,uv).rg;
    vec2 p = (uv-.5)*crop+.5+offset;
    vec3 haze = textureLod(campus,p,1.72).rgb;
    vec3 clear = textureLod(campus,p,0.).rgb;
    vec3 c = mix(haze,clear, .27 + .73*film.g);
    c += vec3(.042,.052,.055)*(1.-film.g);
    if (film.r > .01) {
        vec2 slope = vec2(heightAt(vec2(-pixel.x,0.))-heightAt(vec2(pixel.x,0.)),
                          heightAt(vec2(0.,-pixel.y))-heightAt(vec2(0.,pixel.y)));
        vec3 n = normalize(vec3(slope*3.4,.95));
        // Reversed miniature of the scene inside each convex lens.
        vec3 lens = textureLod(campus,p-n.xy*vec2(.145,.27),.4).rgb;
        float glint = pow(max(0.,dot(n, normalize(vec3(-.25,.67,.66)))),22.);
        float rim = smoothstep(.04,.4,film.r);
        vec3 water = lens * (.54+.52*rim) + vec3(1.,.94,.79)*glint*.94;
        water += .28*smoothstep(.37,.85,-n.y)*rim;
        c = mix(c,water,smoothstep(.018,.18,film.r));
    }
    color = vec4(c,1.);
}`;

function pipeline(gl, img) {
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
    const offset = uniform('offset');
    return {
        resize(w,h,map) {
            gl.viewport(0,0,w,h);
            const ratio = (w/h) / (img.naturalWidth/img.naturalHeight);
            gl.uniform2f(uniform('crop'),.974*Math.min(1,ratio),.974*Math.min(1,1/ratio));
            gl.uniform2f(uniform('pixel'),1/map.width,1/map.height);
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

export function createWindow(canvas, img, onLoss) {
    const gl = canvas.getContext('webgl2',{ antialias:false, depth:false, alpha:false, powerPreference:'low-power' });
    if (!gl) return null;
    const renderer = pipeline(gl,img);
    const map = document.createElement('canvas');
    const fog = document.createElement('canvas');
    const ctx = map.getContext('2d',{willReadFrequently:true});
    const trail = fog.getContext('2d',{willReadFrequently:true});
    const cap = brush('255,0,0',[[0,1],[.4,.87],[.75,.56],[.91,.32],[1,0]]);
    const wipe = brush('0,255,0',[[0,1],[.6,.85],[1,0]]);
    let drops = [], w, h, frame, last = 0, visible = false, paused = false;
    let x = 0, y = 0, tx = 0, ty = 0, previous = null;
    const random = Math.random;
    const bead = (x,y,r,v=0) => ({x,y,r,v,drift:random()*6,aspect:1+random()*.32});
    function resize() {
        const width = canvas.clientWidth, height = canvas.clientHeight;
        if (!width || !height) return;
        const scale = Math.min(1.25,Math.sqrt(1400000/(width*height)));
        canvas.width = Math.round(width*scale);
        canvas.height = Math.round(height*scale);
        w = map.width = fog.width = Math.round(canvas.width*.8);
        h = map.height = fog.height = Math.round(canvas.height*.8);
        trail.fillStyle = '#000';
        trail.fillRect(0,0,w,h);
        renderer.resize(canvas.width,canvas.height,map);
        drops = Array.from({length:Math.ceil(w*h/980)},() =>
            bead(random()*w,random()*h,1.15+random()**4*4.5));
        for (let i=0;i<8;i++) drops.push(bead(random()*w,random()*h,5+random()*4,30+random()*75));
        paint(0);
    }

    function paint(dt) {
        x += (tx-x)*.075;
        y += (ty-y)*.075;
        trail.fillStyle = 'rgba(0,0,0,.016)';
        trail.fillRect(0,0,w,h);
        if (drops.length < w*h/810 && random()<dt*20)
            drops.push(bead(random()*w,random()*h,1.3+random()**3*4));
        if (random()<dt*1.12) drops.push(bead(random()*w,-6,5+random()*4,40));
        for (const d of drops) {
            if (d.r < 1) continue;
            if (d.v || d.r>5.85) {
                d.v = Math.min(175,d.v + dt*(d.r*15-55));
                d.y += dt*d.v;
                d.x += dt*(Math.sin(d.drift+d.y*.045)*9 + random()*8-4);
                d.r -= dt*(.32+d.v*.006);
                trail.drawImage(wipe,d.x-d.r,d.y-d.r*2,2*d.r,3*d.r);
                // Coalesce on contact, conserve cross-sectional area, then shed
                // small beads as the moving drop drains and sticks to the pane.
                for (const q of drops) {
                    if (q===d || !q.r || Math.abs(q.y-d.y)>15) continue;
                    if ((d.x-q.x)**2+(d.y-q.y)**2 < ((d.r+q.r)*.82)**2) {
                        d.x += (q.x-d.x)*q.r/(d.r+q.r);
                        d.r = Math.min(10,Math.hypot(d.r,q.r));
                        q.r = 0;
                    }
                }
                if (drops.length<1450 && random()<dt*6) drops.push(bead(d.x,d.y-d.r*2,1+random()*1.45));
                if (d.r<4.6 || (d.v>65 && random()<dt*.29)) { d.v=0; d.r=Math.min(5,d.r); }
            } else d.r -= dt*.072;
        }
        drops = drops.filter(d=>d.r>=1 && d.y<h+20);
        ctx.globalCompositeOperation='source-over';
        ctx.drawImage(fog,0,0);
        ctx.globalCompositeOperation='lighter';
        for (const d of drops) {
            const ry = d.r*d.aspect*(1+d.v*.002);
            ctx.drawImage(cap,d.x-d.r,d.y-ry,2*d.r,2*ry);
        }
        renderer.draw(map,x,y);
    }

    function tick(now) {
        if (now-last>=32 && w) {
            paint(Math.min(.06,(now-last)/1000));
            last=now;
        }
        frame=requestAnimationFrame(tick);
    }
    function schedule() {
        cancelAnimationFrame(frame);
        if (visible && !paused && !document.hidden) frame=requestAnimationFrame(tick);
    }
    const parent=canvas.parentElement;
    function pointer(e) {
        if (paused || !w || e.pointerType==='touch') return;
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
            for (const d of drops) {
                if ((d.x-cx)**2+(d.y-cy)**2 < (radius*.66)**2) d.r=0;
            }
        }
        previous=[px,py];
    }
    function leave(){ tx=ty=0; previous=null; }
    const bounds=new ResizeObserver(resize);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; schedule();});
    bounds.observe(canvas);
    observer.observe(canvas);
    document.addEventListener('visibilitychange',schedule);
    parent.addEventListener('pointermove',pointer);
    parent.addEventListener('pointerleave',leave);
    canvas.addEventListener('webglcontextlost',onLoss);
    return {
        pause(value) { paused=value; schedule(); },
        destroy() {
            bounds.disconnect();
            observer.disconnect();
            cancelAnimationFrame(frame);
            document.removeEventListener('visibilitychange',schedule);
            parent.removeEventListener('pointermove',pointer);
            parent.removeEventListener('pointerleave',leave);
            canvas.removeEventListener('webglcontextlost',onLoss);
            renderer.dispose();
        }
    };
}
