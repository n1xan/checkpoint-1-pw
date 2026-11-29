import { describe, test, expect } from 'vitest';
import { openRequests, titlesOf, findById, countByStatus, assign } from '../src/requests';
import { requests } from '../src/test-data';

describe('openRequests', () => {
  test('returns only requests that are not resolved, in the original order', () => {
    expect(openRequests(requests).map((r) => r.id)).toEqual([1, 2, 4, 5]);
  });

  test('returns an empty array for an empty list', () => {
    expect(openRequests([])).toEqual([]);
  });
});

describe('titlesOf', () => {
  test('returns all titles in order', () => {
    expect(titlesOf(requests)).toEqual([
      'Broken street light',
      'Pothole on Main Street',
      'Overflowing bin',
      'Fallen tree in park',
      'Flickering lamp post',
    ]);
  });
});

describe('findById', () => {
  test('returns the request with the given id', () => {
    expect(findById(requests, 4)?.title).toBe('Fallen tree in park');
  });

  test('returns undefined when no request has the id', () => {
    expect(findById(requests, 999)).toBeUndefined();
  });
});

describe('countByStatus', () => {
  test('counts the requests per status', () => {
    expect(countByStatus(requests)).toEqual({ Submitted: 2, 'In Review': 2, Resolved: 1 });
  });

  test('includes every status with 0 for an empty list', () => {
    expect(countByStatus([])).toEqual({ Submitted: 0, 'In Review': 0, Resolved: 0 });
  });
});

describe('assign', () => {
  test('returns a request with the assignee and status In Review', () => {
    const result = assign(requests[0]!, 'clerk3');
    expect(result).toEqual({ ...requests[0], assignee: 'clerk3', status: 'In Review' });
  });

  test('does not change the original request', () => {
    const original = { ...requests[0]! };
    assign(original, 'clerk3');
    expect(original.status).toBe('Submitted');
    expect(original).not.toHaveProperty('assignee');
  });
});
