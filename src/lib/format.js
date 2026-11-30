// PART 1 (Menula De Pinto) · SMALL HELPERS used by every part: money and date formatters, and the photo path.

// LKR 9,000
const moneyFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
export const money = (n) => `LKR ${moneyFormat.format(Math.round(n))}`;

// Turns an event's date text ("2027-02-27") into a real date.
export const toDate = (e) => new Date(`${e.date}T00:00:00Z`);

// 27 Feb / 27 Feb 2027 / Sat, 27 February 2027 / Feb
export const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const fullDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const longDate = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const monthShort = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });

// The photo for an event (or a venue).
export const artPath = (e) => `/assets/photos/${e.art}.webp`;
