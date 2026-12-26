import { Link } from 'react-router-dom';
import { societies } from '../data/societiesData';

// Lift this link above a story's stretched headline link.
export function SocietyLink({ code }) {
    const org = societies.find(s => s.shortName === code);
    if (!org) return <span className="text-bfsu-muted">{code}</span>;
    return <Link to={'/societies/' + org.id} className="society-credit">
        {code}<span className="sr-only"> society profile</span>
    </Link>;
}
