import { Play } from 'lucide-react';
import { Button } from './ui/Button';

export function Aftermovie({ event }) {
    return event?.aftermovie && (
        <Button href={event.aftermovie} arrow>
            <Play aria-hidden size={14} fill="currentColor" className="mr-2 inline-block" />
            Watch aftermovie<span className="sr-only"> for {event.title} on Google Drive</span>
        </Button>
    );
}
