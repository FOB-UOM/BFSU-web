import React, { useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Click-to-load YouTube player. Nothing from YouTube loads (no cookies, no third-party scripts)
 * until the visitor presses play, and then only from youtube-nocookie.com. Responsive 16:9.
 */
export const YouTubeEmbed = ({ id, title, poster }) => {
    const [playing, setPlaying] = useState(false);
    return (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-bfsu-line bg-black shadow-soft">
            {playing ? (
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                />
            ) : (
                <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play video: ${title}`}>
                    {poster && <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-90 transition-[opacity,transform] duration-500 group-hover:scale-[1.02] group-hover:opacity-100" />}
                    <span className="absolute inset-0 bg-black/30" aria-hidden="true" />
                    {!poster && (
                        <span className="absolute inset-x-4 top-4 line-clamp-2 text-left text-sm font-semibold text-white sm:inset-x-8 sm:top-8 sm:text-xl">{title}</span>
                    )}
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-bfsu-gold text-bfsu-dark shadow-lift transition-transform duration-300 group-hover:scale-110">
                        <Play size={26} aria-hidden="true" className="ml-1" fill="currentColor" />
                    </span>
                    <span className="absolute bottom-3 left-4 right-4 text-left text-xs font-medium text-white/85">Loads from YouTube when played</span>
                </button>
            )}
        </div>
    );
};
