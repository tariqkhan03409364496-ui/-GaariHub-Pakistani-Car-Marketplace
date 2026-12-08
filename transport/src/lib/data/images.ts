import { unsplash } from "@/lib/utils";

/**
 * Every stock photo used on the site, in one place.
 * Photos are from Unsplash (free to use under the Unsplash licence).
 * Swap any entry for your own fleet photography (e.g. "/images/fleet/coach.jpg"
 * placed in /public, or a Supabase Storage URL) without touching components.
 */
export const images = {
  heroCoach: unsplash("1544620347-c4fd4a3d5957", 2400),
  coachSunset: unsplash("1570125909232-eb263c188f7e"),
  coachDetail: unsplash("1557223562-6c77ef16210f"),
  busInterior: unsplash("1532939163844-547f958e91b4"),
  busPassengers: unsplash("1494515843206-f3117d3f51b7"),
  airportApron: unsplash("1542296332-2e4473faf563"),
  planeWing: unsplash("1436491865332-7a61a109cc05"),
  chauffeurWheel: unsplash("1449965408869-eaa3f722e40d"),
  dubaiSkyline: unsplash("1512453979798-5ea266f8880c", 2400),
  dubaiBurjKhalifa: unsplash("1580674684081-7617fbf3d745"),
  dubaiBurjAlArab: unsplash("1518684079-3c830dcef090"),
  desertRoad: unsplash("1500530855697-b586d89ba3ee"),
  desertSuv: unsplash("1533473359331-0135ef1b58bf"),
  conference: unsplash("1540575467063-178a50c2df87"),
  corporateTeam: unsplash("1521737604893-d14cc237f11d"),
  rangeRover: unsplash("1563720223185-11003d516935"),
  executiveSedan: unsplash("1601362840469-51e4d8d58785"),
  luxurySedanNight: unsplash("1503376780353-7e6692767b70"),
  luxurySilhouette: unsplash("1485291571150-772bcfc10da5"),
  travelPlanning: unsplash("1488646953014-85cb44e25828"),
} as const;
