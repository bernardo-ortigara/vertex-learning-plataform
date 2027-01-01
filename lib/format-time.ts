/**
 * Formats seconds as a clock value: 768 -> "12:48", 3860 -> "01:04:20".
 * Pass `pad: false` for clip lengths, which drop the leading zero: 252 -> "4:12".
 */
export function formatTime(totalSeconds: number, { pad = true }: { pad?: boolean } = {}) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const parts = hours > 0 ? [hours, minutes, safe % 60] : [minutes, safe % 60];

  return parts
    .map((part, index) => (index === 0 && !pad ? String(part) : String(part).padStart(2, "0")))
    .join(":");
}
