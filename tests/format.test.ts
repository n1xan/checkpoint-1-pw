import { describe, test, expect } from 'vitest';
import { formatRequestId, shorten } from '../src/format';

describe('formatRequestId', () => {
  test.each([
    { id: 1, expected: 'REQ-0001' },
    { id: 42, expected: 'REQ-0042' },
    { id: 9999, expected: 'REQ-9999' },
    { id: 12345, expected: 'REQ-12345' },
  ])('formats $id as $expected', ({ id, expected }) => {
    expect(formatRequestId(id)).toBe(expected);
  });

  test.each([0, -5, 1.5])('throws for %s', (id) => {
    expect(() => formatRequestId(id)).toThrow('Id must be a positive whole number');
  });
});

describe('shorten', () => {
  test('keeps a title that already fits', () => {
    expect(shorten('Pothole', 10)).toBe('Pothole');
  });

  test('keeps a title that is exactly the maximum length', () => {
    expect(shorten('1234567890', 10)).toBe('1234567890');
  });

  test('cuts a long title and ends it with ...', () => {
    expect(shorten('Broken street light', 10)).toBe('Broken ...');
  });

  test('the shortened title is exactly maxLength characters long', () => {
    expect(shorten('Fallen tree in the central park', 15)).toHaveLength(15);
  });

  test('removes leading and trailing spaces first', () => {
    expect(shorten('   Pothole   ', 10)).toBe('Pothole');
  });
});
