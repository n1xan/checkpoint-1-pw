import type { ServiceRequest } from './types';

/**
 * A queue of requests waiting for a clerk.
 * next() always returns the most urgent request (lowest priority number).
 * When two requests have the same priority, the one added first comes first.
 *
 * Tip: keep the requests in a private array field.
 */
export class RequestQueue {
  /** Adds a request to the queue. */
  add(request: ServiceRequest): void {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** How many requests are waiting. */
  get size(): number {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /** True when no requests are waiting. */
  isEmpty(): boolean {
    // TODO: implement
    throw new Error('Not implemented');
  }

  /**
   * Removes and returns the most urgent request.
   * Throws an Error with the message 'Queue is empty' when there is nothing to return.
   */
  next(): ServiceRequest {
    // TODO: implement
    throw new Error('Not implemented');
  }
}
