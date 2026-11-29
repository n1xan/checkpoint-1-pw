import { describe, test, expect, beforeEach } from 'vitest';
import { RequestQueue } from '../src/request-queue';
import { requests } from '../src/test-data';

describe('RequestQueue', () => {
  let queue: RequestQueue;

  beforeEach(() => {
    queue = new RequestQueue();
  });

  test('a new queue is empty', () => {
    expect(queue.isEmpty()).toBe(true);
    expect(queue.size).toBe(0);
  });

  test('size grows when requests are added', () => {
    queue.add(requests[0]!);
    queue.add(requests[1]!);
    expect(queue.size).toBe(2);
    expect(queue.isEmpty()).toBe(false);
  });

  test('next returns the most urgent request', () => {
    queue.add(requests[2]!); // priority 4
    queue.add(requests[1]!); // priority 1
    queue.add(requests[4]!); // priority 3
    expect(queue.next().id).toBe(2);
  });

  test('next removes the request from the queue', () => {
    queue.add(requests[0]!);
    queue.add(requests[1]!);
    queue.next();
    expect(queue.size).toBe(1);
  });

  test('requests with the same priority come out in the order they were added', () => {
    queue.add(requests[1]!); // id 2, priority 1
    queue.add(requests[3]!); // id 4, priority 1
    expect(queue.next().id).toBe(2);
    expect(queue.next().id).toBe(4);
  });

  test('next throws when the queue is empty', () => {
    expect(() => queue.next()).toThrow('Queue is empty');
  });
});
