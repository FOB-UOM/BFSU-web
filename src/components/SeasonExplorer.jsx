import { useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, X, Leaf, Clock3 } from 'lucide-react';
import { available, labels } from '../data/seasons';
import { useSeasonChoice } from '../context/SeasonContext';
import { useTheme } from '../context/ThemeContext';

export function SeasonExplorer() {
    const { current, override, choose } = useSeasonChoice();
    const { theme } = useTheme();
    const { pathname, hash } = useLocation();
    const navigate = useNavigate();
    const dialog = useRef(null);
    const [open, setOpen] = useState(false);

    useLayoutEffect(() => {
        if (!open) return;
        dialog.current.showModal();
        dialog.current.querySelector('[aria-pressed=true]')?.focus({ preventScroll:true });
    }, [open]);
    function visit(id) {
        choose(id);
        dialog.current.close();
        if (pathname !== '/') {
            navigate('/');
        } else {
            if (hash) navigate('/', { replace:true });
            document.getElementById('main')?.focus({ preventScroll: true });
            window.scrollTo({ top:0, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
        }
    }

    return <>
        <button className="explore-seasons" type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
            <Leaf size={17} aria-hidden /> Explore seasons
        </button>
        <dialog className="season-album" ref={dialog} aria-labelledby="season-title"
            aria-describedby="season-hint" onClose={() => setOpen(false)}
            onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
            {open && <div className="season-content">
                <div className="season-title">
                    <h2 id="season-title">Explore seasons</h2>
                    <button type="button" className="season-close" aria-label="Close seasons"
                        onClick={() => dialog.current.close()}><X size={22} /></button>
                </div>
                <p id="season-hint">Visit the Faculty entrance in a different season. Your choice lasts for this tab.</p>
                <div className="season-views">
                    {[null, ...available].map(id => {
                        const selected = id === override;
                        const photo = id || current;
                        return <button key={id || 'auto'} type="button"
                            aria-pressed={selected} onClick={() => visit(id)}>
                            <span className="season-photo">
                                <img width="232" height="131" src={'/images/seasons/thumb/'+photo+'-'+theme+'.webp'} alt="" />
                                {!id && <span><Clock3 aria-hidden size={18} />{labels[current]}</span>}
                            </span>
                            <span className="season-name">{id ? labels[id] : 'Automatic'}
                                {selected && <Check size={17} aria-hidden />}
                            </span>
                        </button>;
                    })}
                </div>
            </div>}
        </dialog>
    </>;
}
