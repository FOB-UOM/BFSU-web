import { useEffect, useRef } from 'react';

// Atapattama lanterns, with a paper square facing the viewer, triangular
// corners, split bamboo ribs and separate strips of tissue below the frame.
export default function Lanterns() {
    const ref=useRef(null);
    useEffect(()=>{
        const group=ref.current;
        const parent=group.parentElement;
        const media=matchMedia('(prefers-reduced-motion: reduce)');
        let intersecting = false;
        function sync() {
            group.classList.toggle('in-view',intersecting && !document.hidden);
            if (!intersecting || document.hidden) calm();
        }
        document.addEventListener('visibilitychange',sync);
        const visible=new IntersectionObserver(([entry])=>{
            intersecting = entry.isIntersecting;
            sync();
        });
        visible.observe(group);
        function breeze(e) {
            if (!intersecting || document.hidden || media.matches || group.closest('[data-effects=paused]')) return;
            const box=group.getBoundingClientRect();
            const x=(e.clientX-box.left)/box.width;
            group.style.setProperty('--breeze',(x-.5)*(e.type==='pointerdown'?12:5)+'deg');
        }
        function calm(){group.style.removeProperty('--breeze')}
        parent.addEventListener('pointermove',breeze,{passive:true});
        parent.addEventListener('pointerdown',breeze,{passive:true});
        parent.addEventListener('pointerleave',calm);
        return ()=>{
            visible.disconnect();
            document.removeEventListener('visibilitychange',sync);
            parent.removeEventListener('pointermove',breeze);
            parent.removeEventListener('pointerdown',breeze);
            parent.removeEventListener('pointerleave',calm);
        };
    },[]);
    return <div ref={ref} className="lanterns" aria-hidden="true">
        <svg width="0" height="0" className="absolute"><defs>
            <radialGradient id="rice-paper">
                <stop stopColor="#fffef0"/><stop offset=".7" stopColor="#fff1be"/>
                <stop offset="1" stopColor="#ffcb84"/>
            </radialGradient>
        </defs></svg>
        {[0,1,2,3,4].map(i=><div className="pendant" key={i}>
            <svg viewBox="0 0 100 202" fill="none" stroke="#995623" strokeWidth=".9">
                <path d="M27 6L50 -13L73 6" stroke="#e9cea0"/>
                <g className="fringe" stroke="none">
                    {Array.from({length:16},(_,j)=>
                        <path key={j} fill={['#fcdda9','#ffecbd','#ffc47d','#fff1c9'][j%4]}
                            d={'M'+(24+j*3.2)+' 80 q-4 20 0 46 t'+(Math.sin(j)*8)+' '+(45+18*Math.sin(1.6*j))+' l2.4 1 q4 -25 0 -48 T'+(27+j*3.2)+' 80'}/>)}
                </g>
                <path d="M27 6H73L98 32V60L73 86H27L2 60V32Z" fill="url(#rice-paper)"/>
                <path d="M2 32L27 6V86L2 60Z" fill="#dc872f" fillOpacity=".44"/>
                <path d="M73 6L98 32V60L73 86Z" fill="#ffbc5c" fillOpacity=".39"/>
                <path d="M2 32L27 23H73L98 32L73 69H27L2 32M2 60L27 69M73 69L98 60"/>
                <path d="M27 69L73 69V86H27Z" fill="#ffc779" fillOpacity=".62"/>
                <path d="M25 86H75" strokeWidth="2"/>
            </svg>
        </div>)}
    </div>;
}
