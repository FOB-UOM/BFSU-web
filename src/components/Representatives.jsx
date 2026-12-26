import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import './representatives.css';

const portraitUrl = member => `/committee/${member.portrait}.webp`;

function Name({ member }) {
    return <span className="member-name" lang={member.english ? 'en' : 'si'}>
        {member.english || member.name}
    </span>;
}

export function Representatives({ members }) {
    const dialog = useRef(null);
    const [index, setIndex] = useState(null);
    const touch = useRef(null);
    const current = members[index];
    const move = step => setIndex(i => (i + step + members.length) % members.length);
    const open = i => {
        setIndex(i);
        dialog.current.showModal();
    };

    return (
        <>
            <ul className="roster directory">
                {members.map((member, i) => (
                    <li key={member.portrait}>
                        <button type="button" aria-haspopup="dialog" onClick={() => open(i)}>
                            <span className="portrait-window">
                                <img loading="eager" decoding="async" width="116" height="128" alt="" src={portraitUrl(member)} style={{ objectPosition: '50% 20%' }} />
                            </span>
                            <Name member={member} />
                            <span className="office">{member.role}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <dialog className="portrait-viewer" aria-label="Your Representatives" ref={dialog}
                onClose={() => setIndex(null)}
                onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
                onKeyDown={event => {
                    if (event.key === 'ArrowLeft') move(-1);
                    if (event.key === 'ArrowRight') move(1);
                }}>
                <div className="portrait-stage">
                    <button type="button" className="portrait-close" aria-label="Close portrait" onClick={() => dialog.current.close()}>
                        <X aria-hidden />
                    </button>
                    <div aria-live="polite" aria-atomic="true"
                        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
                        onTouchCancel={() => { touch.current = null; }}
                        onTouchEnd={event => {
                            const start = touch.current;
                            touch.current = null;
                            if (!start) return;
                            const end = event.changedTouches[0];
                            const dx = end.clientX - start.clientX;
                            if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY))) move(dx > 0 ? -1 : 1);
                        }}>
                        {current && <figure key={current.portrait}>
                            <img src={portraitUrl(current)} alt="" width="116" height="128" />
                            <figcaption>
                                <Name member={current} />
                                <span className="office">{current.role}</span>
                            </figcaption>
                        </figure>}
                    </div>
                    <div className="portrait-controls">
                        <button type="button" aria-label="Previous representative" onClick={() => move(-1)}><ArrowLeft aria-hidden /></button>
                        <span>{index + 1} / {members.length}</span>
                        <button type="button" aria-label="Next representative" onClick={() => move(1)}><ArrowRight aria-hidden /></button>
                    </div>
                </div>
            </dialog>
        </>
    );
}
