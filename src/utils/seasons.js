import { calendar, available } from '../data/seasons.js';

const colombo = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Colombo', hourCycle: 'h23',
    year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', second: 'numeric',
});

export function seasonAt(date = new Date(), schedule = calendar) {
    const local = {};
    for (const {type, value} of colombo.formatToParts(date)) {
        if (type !== 'literal') local[type] = Number(value);
    }
    const {year, month, day, hour, minute, second} = local;
    const scheduled = schedule.find(s => (s.year == null || year === s.year)
        && month === s.month && day >= s.first && day <= s.last)?.id ?? 'rain';
    const remaining = ((24-hour)*3600 - minute*60 - second)*1000 - date.getMilliseconds();
    return { scheduled, active: available.includes(scheduled) ? scheduled : 'rain', remaining };
}
