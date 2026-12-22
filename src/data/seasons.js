// Colombo calendar dates, inclusive. First match wins. Omit year to repeat annually.
// Add separate rows for Vesak and Poson each year once their dates are confirmed.
export const calendar = [
    { id: 'christmas', month: 12, first: 1, last: 31 },
    { id: 'valentines', month: 2, first: 8, last: 14 },
    { id: 'new-year', month: 4, first: 1, last: 30 },
    { id: 'vesak', year: 2027, month: 5, first: 17, last: 23 },
    { id: 'poson', year: 2027, month: 6, first: 15, last: 21 },
    { id: 'halloween', month: 10, first: 29, last: 31 },
];

// Only enable a season once its scene, effects and controls are ready.
export const labels = {
    rain: 'Rain', christmas: 'Christmas', valentines: 'Valentine’s',
    'new-year': 'Avurudu', vesak: 'Vesak', poson: 'Poson', halloween: 'Halloween'
};
export const available = Object.keys(labels);
