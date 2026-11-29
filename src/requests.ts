import type { ServiceRequest, Status } from './types';

/** Returns only the requests that are not 'Resolved'. Keeps the original order. */
export function openRequests(list: ServiceRequest[]): ServiceRequest[] {
  // TODO: implement
  throw new Error('Not implemented');
}

/** Returns the titles of all requests, in the same order. */
export function titlesOf(list: ServiceRequest[]): string[] {
  // TODO: implement
  throw new Error('Not implemented');
}

/** Returns the request with the given id, or undefined if there is none. */
export function findById(list: ServiceRequest[], id: number): ServiceRequest | undefined {
  // TODO: implement
  throw new Error('Not implemented');
}

/**
 * Counts the requests per status. Every status is present in the result,
 * even when its count is 0.
 *   { Submitted: 2, 'In Review': 2, Resolved: 1 }
 */
export function countByStatus(list: ServiceRequest[]): Record<Status, number> {
  // TODO: implement
  throw new Error('Not implemented');
}

/**
 * Returns a NEW request object with the assignee set and the status 'In Review'.
 * The original request must not be changed.
 */
export function assign(request: ServiceRequest, assignee: string): ServiceRequest {
  // TODO: implement
  throw new Error('Not implemented');
}
