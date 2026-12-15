// FilmFreeway closes every deadline at 11:59 PM Pacific Time on the listed date
// (https://filmfreeway.com/help/article/16088/what-time-do-submission-deadlines-close).
// Pacific is UTC-8 in December and February, so 11:59 PM there is 07:59 UTC the next day.
export const CLOSING_TIME = '11:59 PM Pacific Time';

export const DEADLINES = {
  regular: {
    at: Date.parse('2027-01-01T07:59:00Z'),
    iso: '2027-01-01T07:59:00Z',
    date: '31 December 2026',
    short: '31 Dec 2026',
    london: '07:59 London time on 1 January 2027',
    fee: '$20',
  },
  extended: {
    at: Date.parse('2027-02-18T07:59:00Z'),
    iso: '2027-02-18T07:59:00Z',
    date: '17 February 2027',
    short: '17 Feb 2027',
    london: '07:59 London time on 18 February 2027',
    fee: '$35',
  },
};

export const MINUTE = 60_000;

// 'regular' until the regular deadline, 'extended' until the extended one, then 'closed'.
export function phaseAt(time) {
  if (time < DEADLINES.regular.at) return 'regular';
  if (time < DEADLINES.extended.at) return 'extended';
  return 'closed';
}

// Phase right now, for server-rendered pages (re-evaluated whenever the page is rebuilt).
export function currentPhase() {
  return phaseAt(Date.now());
}
