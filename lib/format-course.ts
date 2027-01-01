/** 8835 -> "2h 27m". Lesson times use formatTime instead. */
export function formatCourseDuration(totalSeconds: number) {
  const totalMinutes = Math.round(totalSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes}m`;
  return minutes === 0 ? `${hours}h` : `${hours}h ${minutes}m`;
}

/** Prices are in US dollars: 99 -> "$99", 49.5 -> "$49.50", 0 -> "Free". */
export function formatPrice(price: number) {
  if (price === 0) return "Free";
  return price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  });
}

/** "beginner" -> "Beginner". */
export function formatLevel(level: string) {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

/** (1, "module") -> "1 module", (26380, "student") -> "26,380 students". */
export function formatCount(count: number, noun: string) {
  return `${count.toLocaleString("en-US")} ${noun}${count === 1 ? "" : "s"}`;
}
