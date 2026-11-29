import { describe, test, expect } from 'vitest';
import { slaHours, isOverdue } from '../src/sla';
import type { ServiceRequest } from '../src/types';

describe('slaHours', () => {
  test.each([
    { priority: 1, expected: 4 },
    { priority: 2, expected: 24 },
    { priority: 3, expected: 24 },
    { priority: 4, expected: 72 },
    { priority: 5, expected: 72 },
  ])('priority $priority has an SLA of $expected hours', ({ priority, expected }) => {
    expect(slaHours(priority)).toBe(expected);
  });

  test.each([0, 6, -1, 2.5])('throws for priority %s', (priority) => {
    expect(() => slaHours(priority)).toThrow('Priority must be 1-5');
  });
});

describe('isOverdue', () => {
  const base: ServiceRequest = {
    id: 1, title: 'Street light', category: 'Lighting', priority: 1, status: 'Submitted', hoursOpen: 0,
  };

  test('returns true for an open P1 request open for 5 hours', () => {
    expect(isOverdue({ ...base, hoursOpen: 5 })).toBe(true);
  });

  test('returns false when the request is exactly at its SLA', () => {
    expect(isOverdue({ ...base, hoursOpen: 4 })).toBe(false);
  });

  test('returns false for resolved requests, however long they were open', () => {
    expect(isOverdue({ ...base, status: 'Resolved', hoursOpen: 500 })).toBe(false);
  });

  test('uses the SLA of the request priority', () => {
    expect(isOverdue({ ...base, priority: 3, hoursOpen: 20 })).toBe(false);
    expect(isOverdue({ ...base, priority: 3, hoursOpen: 25 })).toBe(true);
  });
});
