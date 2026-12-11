import { organization } from './organization';

export interface ScheduleVenue {
  name: string;
  address: string;
}

export function resolveScheduleVenue(venue?: Record<string, unknown>): ScheduleVenue {
  const name = typeof venue?.name === 'string' && venue.name.trim()
    ? venue.name.trim()
    : organization.academyName;
  const address = typeof venue?.address === 'string' && venue.address.trim()
    ? venue.address.trim()
    : organization.address;

  return { name, address };
}
