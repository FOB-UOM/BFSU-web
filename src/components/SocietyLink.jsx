import { Link } from 'react-router-dom';
import { departmentalSocieties } from '../data/societiesData';

// Lift this link above a story's stretched headline link.
// BFSU is the statutory Union (/about#committee); SOBA, FSS, BPMSS are departmental societies.
export function SocietyLink({ code }) {
    if (code === 'BFSU') {
        return <Link to="/about#committee" className="society-credit">
            BFSU<span className="sr-only"> — Our Union</span>
        </Link>;
    }
    const org = departmentalSocieties.find(s => s.shortName === code);
    if (!org) return <span className="text-bfsu-muted">{code}</span>;
    return <Link to={'/societies/' + org.id} className="society-credit">
        {code}<span className="sr-only"> departmental society profile</span>
    </Link>;
}
