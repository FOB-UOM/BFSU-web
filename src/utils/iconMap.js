import {
    Calendar, Clock, Library, Book, AlertCircle, Link as LinkIcon, Trophy, FileText, Users,
    Heart, Coffee, MapPin, Megaphone, Sparkles, GraduationCap, Music, Handshake,
} from 'lucide-react';

// Keys must match src/utils/iconKeys.js. Data files only ever store the string key.
const map = {
    calendar: Calendar,
    clock: Clock,
    library: Library,
    book: Book,
    alert: AlertCircle,
    link: LinkIcon,
    trophy: Trophy,
    file: FileText,
    users: Users,
    heart: Heart,
    coffee: Coffee,
    mapPin: MapPin,
    megaphone: Megaphone,
    sparkles: Sparkles,
    graduationCap: GraduationCap,
    music: Music,
    handshake: Handshake,
};

export const getIcon = (key, fallback = Calendar) => map[key] || fallback;
