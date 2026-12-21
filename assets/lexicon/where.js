/* where.js, Lexicon II
   Where Simon is, as a dated schedule. The edition bar (main.js on the home page, pages.js on the others) shows the
   current stop and its local time; the globe (globe.js) lifts the fog over every stop already reached.
   A stop starts at its local arrival time, written with that day's UTC offset, and holds until the next one starts.
   The first stop has no start; the last holds from then on. Places are public city-centre coordinates only.
   To see the page as it will be on another day, add ?now=2027-01-12 (or a full date-time) to the address. */
(function () {
  "use strict";
  if (window.LexWhere) return;

  // a place's id on the globe, as globe.js makes it: "Kuala Lumpur" → "kualalumpur"
  const slug = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");

  // start, label, IANA time zone, lon, lat
  const STOPS = [
    ["", "Prague, Czechia", "Europe/Prague", 14.4378, 50.0755],
    ["2027-01-04T15:00:00+02:00", "Athens, Greece", "Europe/Athens", 23.7275, 37.9838],
    ["2027-01-08T20:40:00+02:00", "Larnaca, Cyprus", "Asia/Nicosia", 33.6233, 34.9229],
    ["2027-01-09T18:00:00+02:00", "Kyrenia, Northern Cyprus", "Asia/Nicosia", 33.3199, 35.3406],
    ["2027-01-10T17:20:00+03:00", "Istanbul, Türkiye", "Europe/Istanbul", 28.9784, 41.0082],
    ["2027-01-14T14:35:00+02:00", "Cairo, Egypt", "Africa/Cairo", 31.2357, 30.0444],
    ["2027-01-19T07:20:00+05:30", "Delhi, India", "Asia/Kolkata", 77.2090, 28.6139],
    ["2027-01-20T09:50:00+05:30", "Agra, India", "Asia/Kolkata", 78.0081, 27.1767],
    ["2027-01-21T17:00:00+05:30", "Jaipur, India", "Asia/Kolkata", 75.7873, 26.9124],
    ["2027-01-25T08:00:00+07:00", "Siem Reap, Cambodia", "Asia/Phnom_Penh", 103.8597, 13.3671],
    ["2027-01-28T16:25:00+07:00", "Bangkok, Thailand", "Asia/Bangkok", 100.5018, 13.7563],
    ["2027-01-31T12:40:00+07:00", "Chiang Mai, Thailand", "Asia/Bangkok", 98.9853, 18.7883],
    ["2027-02-04T18:45:00+08:00", "Kuala Lumpur, Malaysia", "Asia/Kuala_Lumpur", 101.6869, 3.1390],
    ["2027-02-10T06:25:00+08:00", "Shanghai, China", "Asia/Shanghai", 121.4737, 31.2304],
    ["2027-02-14T15:00:00+08:00", "Chengdu, China", "Asia/Shanghai", 104.0665, 30.5728],
    ["2027-02-18T21:20:00+08:00", "Taipei, Taiwan", "Asia/Taipei", 121.5654, 25.0330],
    ["2027-02-22T17:55:00+09:00", "Kyoto, Japan", "Asia/Tokyo", 135.7681, 35.0116],
    ["2027-02-27T13:00:00+09:00", "Kanazawa, Japan", "Asia/Tokyo", 136.6256, 36.5613],
    ["2027-03-02T17:00:00+09:00", "Tokyo, Japan", "Asia/Tokyo", 139.6917, 35.6895],
    ["2027-03-06T13:45:00-08:00", "San Francisco, Calif.", "America/Los_Angeles", -122.4194, 37.7749],
  ].map((s) => { const name = s[1].split(",")[0]; return { t: s[0] ? Date.parse(s[0]) : -Infinity, label: s[1], tz: s[2], name, id: slug(name), lon: s[3], lat: s[4] }; });

  let skew = 0;
  try {
    const q = new URLSearchParams(location.search).get("now"), t = q ? Date.parse(q) : NaN;
    if (!isNaN(t)) skew = t - Date.now();
  } catch (e) { /* no URLSearchParams: the real time */ }
  const now = () => new Date(Date.now() + skew);

  // the stop in effect at `d` (default: now)
  function here(d) {
    const t = +(d || now());
    let k = 0;
    for (let i = 1; i < STOPS.length; i++) if (STOPS[i].t <= t) k = i;
    return STOPS[k];
  }
  // every stop reached by `d`, in order
  const been = (d) => { const t = +(d || now()); return STOPS.filter((s) => s.t <= t); };
  // the trip stop Simon last left, or null. Prague is home, not a trip, so there is none until he has left Athens
  const last = (d) => { const k = STOPS.indexOf(here(d)); return k >= 2 ? STOPS[k - 1] : null; };

  window.LexWhere = { now, here, been, last, STOPS };
})();
