// Append our trip dates to an Airbnb room URL so the listing opens pre-filled.
// Keeps the raw URL in /data; one place to change the dates.
import trip from "../data/trip.json";

export function withTripDates(url) {
  const { checkIn, checkOut, adults } = trip.dates;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}check_in=${checkIn}&check_out=${checkOut}&adults=${adults}`;
}
