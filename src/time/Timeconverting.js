export function Timeconverting(minutes) {
  const hrs = Math.floor(minutes / 60);
  const remainingmin = minutes % 60;
  return `${hrs}h ${remainingmin}m`;
}
