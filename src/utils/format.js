export function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes} min ${seconds} s`;
}

export function formatHour(hour24) {
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  return `${hour24 % 12 || 12}:00 ${suffix}`;
}

export const formatHourRange = (start) =>
  `${formatHour(start)} – ${formatHour(start + 1)}`;
