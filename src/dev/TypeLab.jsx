import { useLayoutEffect, useRef, useState } from 'react';
import App from '../App';
import { available, labels } from '../data/seasons';
import './lab.css';

const studies = {
    A: 'Newsreader + Instrument Serif',
    B: 'Newsreader + Newsreader Italic',
    C: 'Outfit + Source Serif 4',
    D: 'Fraunces'
};
const params = new URLSearchParams(location.search);
const initial = Object.hasOwn(studies, params.get('study')) ? params.get('study') : 'A';
const theme = params.get('mode') === 'light' ? 'light' : 'dark';
const scene = available.includes(params.get('scene')) ? params.get('scene') : 'christmas';

export function TypeLab() {
    if (location.pathname === '/type-lab') return <Comparison />;
    document.documentElement.dataset.study ||= initial;
    return <App study={{ theme, scene }} />;
}

function Comparison() {
    const [type, setType] = useState(initial);
    const [season, setSeason] = useState(scene);
    const [mode, setMode] = useState(theme);
    const [phone, setPhone] = useState(params.get('size') === 'mobile');
    const frame = useRef(null);
    const width = phone ? 390 : 1366;
    const height = phone ? 844 : 850;
    const query = new URLSearchParams({ study:type, mode, scene:season, size:phone ? 'mobile' : 'desktop' });
    useLayoutEffect(() => {
        const pane = frame.current;
        const observer = new ResizeObserver(([{contentRect:r}]) => {
            pane.style.transform = 'scale(' + Math.min(r.width / width, r.height / height, 1) + ')';
        });
        observer.observe(pane.parentElement);
        return () => observer.disconnect();
    }, [width,height]);
    function apply() {
        const html = frame.current.contentDocument?.documentElement;
        if (html) html.dataset.study = type;
    }
    useLayoutEffect(() => {
        document.title = 'BFSU • Type studies';
        history.replaceState(null,'','?' + query);
        apply();
    }, [type, mode, season, phone]);
    return <main className="type-lab">
        <header><h1>Type studies</h1>
            <div role="group" aria-label="Composition">
                {Object.entries(studies).map(([key,name]) => <button key={key} aria-pressed={type === key}
                    onClick={() => setType(key)}>{key}　{name}</button>)}
            </div>
        </header>
        <div className="proof">
            <iframe title="Interactive BFSU preview" ref={frame} width={width} height={height}
                src={'/?study=A&scene='+season+'&mode='+mode} onLoad={apply} />
        </div>
        <footer>
            <div role="group" aria-label="Viewport">
                <button aria-pressed={!phone} onClick={() => setPhone(false)}>Desktop</button>
                <button aria-pressed={phone} onClick={() => setPhone(true)}>Mobile</button>
            </div>
            <div role="group" aria-label="Theme">
                {['light','dark'].map(m => <button key={m} aria-pressed={mode===m} onClick={() => setMode(m)}>{m==='dark'?'Dark':'Light'}</button>)}
            </div>
            <label>Scene <select value={season} onChange={e=>setSeason(e.target.value)}>
                {available.map(s => <option key={s} value={s}>{labels[s]}</option>)}
            </select></label>
            <a target="_blank" rel="noopener" href={'/?'+query}>Full size ↗</a>
        </footer>
    </main>;
}
