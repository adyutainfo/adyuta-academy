export function schedulePath(schedule: { startDate: string; scheduleSlug: string }): string {
  const [year, month, day] = schedule.startDate.slice(0, 10).split('-');
  return `/jadwal/${year}/${month}/${day}/${schedule.scheduleSlug}/`;
}
