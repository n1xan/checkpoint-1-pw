import type { ServiceRequest } from './types';

/**
 * Something that can load a request, e.g. over HTTP.
 * The tests pass in a fake client, so no real server is needed.
 * getRequest returns a Promise that rejects if the request does not exist.
 */
export interface RequestClient {
  getRequest(id: number): Promise<ServiceRequest>;
}

/** Loads one request and returns its title. */
export async function loadTitle(client: RequestClient, id: number): Promise<string> {
  // TODO: implement
  throw new Error('Not implemented');
}

/**
 * Loads one request. If loading fails for any reason, returns null instead of throwing.
 */
export async function loadOrNull(client: RequestClient, id: number): Promise<ServiceRequest | null> {
  // TODO: implement
  throw new Error('Not implemented');
}

/**
 * Loads all the given ids ONE AFTER ANOTHER (in order) and returns the requests
 * in the same order as the ids.
 */
export async function loadAll(client: RequestClient, ids: number[]): Promise<ServiceRequest[]> {
  // TODO: implement
  throw new Error('Not implemented');
}
