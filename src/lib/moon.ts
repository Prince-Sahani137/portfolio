// Low-precision lunar ephemeris (Paul Schlyter's "How to compute planetary positions",
// with the main perturbation terms). Good to roughly 0.1–0.2 degrees, which is plenty
// for drawing the Moon on a globe. No dependencies.

const RAD = Math.PI / 180;
const norm = (deg: number) => ((deg % 360) + 360) % 360;
const sin = (deg: number) => Math.sin(deg * RAD);
const cos = (deg: number) => Math.cos(deg * RAD);

export type MoonState = {
  /** latitude / longitude (degrees) of the point on Earth directly under the Moon */
  subLat: number;
  subLon: number;
  /** distance from Earth's centre, in Earth radii (about 56–64) */
  distance: number;
  /** 0 = new, 1 = full */
  illumination: number;
  waxing: boolean;
  phaseName: string;
  /** days since the last new moon, approximately */
  age: number;
  /** unit vector from Earth's centre toward the Moon, equatorial inertial frame */
  eci: [number, number, number];
  ra: number;
  dec: number;
};

function solveKepler(Mdeg: number, e: number) {
  let E = Mdeg + (e * 180) / Math.PI * sin(Mdeg) * (1 + e * cos(Mdeg));
  for (let i = 0; i < 8; i += 1) {
    const dE = (E - (e * 180) / Math.PI * sin(E) - Mdeg) / (1 - e * cos(E));
    E -= dE;
    if (Math.abs(dE) < 1e-7) break;
  }
  return E;
}

export function julianDay(date: Date) {
  return date.getTime() / 86400000 + 2440587.5;
}

export function gmst(date: Date) {
  return norm(280.46061837 + 360.98564736629 * (julianDay(date) - 2451545.0));
}

export function moonState(date: Date): MoonState {
  const d = julianDay(date) - 2451543.5; // days since 1999-12-31 00:00 UT

  // Moon's orbital elements
  const N = norm(125.1228 - 0.0529538083 * d);
  const i = 5.1454;
  const w = norm(318.0634 + 0.1643573223 * d);
  const e = 0.0549;
  const M = norm(115.3654 + 13.0649929509 * d);

  // Sun's mean elements (needed for perturbations and the phase)
  const Ws = 282.9404 + 4.70935e-5 * d;
  const Ms = norm(356.047 + 0.9856002585 * d);
  const Ls = norm(Ws + Ms);
  const Lm = norm(N + w + M);
  const D = Lm - Ls;
  const F = Lm - N;

  const E = solveKepler(M, e);
  const xv = 60.2666 * (cos(E) - e);
  const yv = 60.2666 * Math.sqrt(1 - e * e) * sin(E);
  const v = Math.atan2(yv, xv) / RAD;
  let r = Math.hypot(xv, yv);

  const vw = v + w;
  const xh = r * (cos(N) * cos(vw) - sin(N) * sin(vw) * cos(i));
  const yh = r * (sin(N) * cos(vw) + cos(N) * sin(vw) * cos(i));
  const zh = r * (sin(vw) * sin(i));

  let lon = Math.atan2(yh, xh) / RAD;
  let lat = Math.atan2(zh, Math.hypot(xh, yh)) / RAD;

  lon +=
    -1.274 * sin(M - 2 * D) +
    0.658 * sin(2 * D) -
    0.186 * sin(Ms) -
    0.059 * sin(2 * M - 2 * D) -
    0.057 * sin(M - 2 * D + Ms) +
    0.053 * sin(M + 2 * D) +
    0.046 * sin(2 * D - Ms) +
    0.041 * sin(M - Ms) -
    0.035 * sin(D) -
    0.031 * sin(M + Ms) -
    0.015 * sin(2 * F - 2 * D) +
    0.011 * sin(M - 4 * D);
  lat +=
    -0.173 * sin(F - 2 * D) -
    0.055 * sin(M - F - 2 * D) -
    0.046 * sin(M + F - 2 * D) +
    0.033 * sin(F + 2 * D) +
    0.017 * sin(2 * M + F);
  r += -0.58 * cos(M - 2 * D) - 0.46 * cos(2 * D);

  // ecliptic -> equatorial
  const ecl = 23.4393 - 3.563e-7 * d;
  const xg = Math.cos(lat * RAD) * cos(lon);
  const yg = Math.cos(lat * RAD) * sin(lon);
  const zg = sin(lat);
  const xe = xg;
  const ye = yg * cos(ecl) - zg * sin(ecl);
  const ze = yg * sin(ecl) + zg * cos(ecl);
  const ra = norm(Math.atan2(ye, xe) / RAD);
  const dec = Math.atan2(ze, Math.hypot(xe, ye)) / RAD;

  // Sun's ecliptic longitude -> phase
  const es = 0.016709 - 1.151e-9 * d;
  const Es = Ms + ((es * 180) / Math.PI) * sin(Ms) * (1 + es * cos(Ms));
  const xs = cos(Es) - es;
  const ys = Math.sqrt(1 - es * es) * sin(Es);
  const lonSun = norm(Math.atan2(ys, xs) / RAD + Ws);

  const elong = Math.acos(Math.max(-1, Math.min(1, Math.cos(lat * RAD) * cos(lon - lonSun))));
  const illumination = (1 - Math.cos(elong)) / 2;
  const diff = norm(lon - lonSun);
  const waxing = diff < 180;
  const age = (diff / 360) * 29.530588;

  let phaseName: string;
  if (diff < 6 || diff > 354) phaseName = "new moon";
  else if (diff < 84) phaseName = "waxing crescent";
  else if (diff < 96) phaseName = "first quarter";
  else if (diff < 174) phaseName = "waxing gibbous";
  else if (diff < 186) phaseName = "full moon";
  else if (diff < 264) phaseName = "waning gibbous";
  else if (diff < 276) phaseName = "last quarter";
  else phaseName = "waning crescent";

  return {
    subLat: dec,
    subLon: ((ra - gmst(date) + 540) % 360) - 180,
    distance: r,
    illumination,
    waxing,
    phaseName,
    age,
    eci: [xe, ye, ze],
    ra,
    dec,
  };
}

/** Where the Moon is in the sky for someone standing at (lat, lon). Degrees. */
export function moonHorizon(date: Date, lat: number, lon: number) {
  const m = moonState(date);
  const H = gmst(date) + lon - m.ra;
  const sinAlt = sin(lat) * sin(m.dec) + cos(lat) * cos(m.dec) * cos(H);
  let alt = Math.asin(sinAlt) / RAD;
  // parallax: the Moon is close enough that it shifts almost a degree
  alt -= (Math.asin(Math.cos(alt * RAD) / m.distance) / RAD);
  const az = norm(
    Math.atan2(sin(H), cos(H) * sin(lat) - Math.tan(m.dec * RAD) * cos(lat)) / RAD + 180,
  );
  return { alt, az };
}

const POINTS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
export const compass = (az: number) => POINTS[Math.round(az / 22.5) % 16];
