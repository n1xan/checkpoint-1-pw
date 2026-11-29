import type { ServiceRequest } from './types';

/**
 * Returns how many hours a request may stay open, based on its priority.
 *   priority 1      -> 4 hours
 *   priority 2 or 3 -> 24 hours
 *   priority 4 or 5 -> 72 hours
 * Throws an Error with the message 'Priority must be 1-5' for any other value.
 */
export function slaHours(priority: number): number {
  // TODO: implement
  throw new Error('Not implemented');
}

/**
 * A request is overdue when it is NOT resolved
 * and it has been open for MORE hours than its SLA allows.
 */
export function isOverdue(request: ServiceRequest): boolean {
  // TODO: implement
  throw new Error('Not implemented');
}
