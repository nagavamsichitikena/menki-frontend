export function formatTournamentDate(value) {
  const date = new Date(`${value}:00+05:30`)
  return `${new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(date)} IST`
}
