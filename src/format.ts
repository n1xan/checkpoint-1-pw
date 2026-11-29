/**
 * Formats a request id as 'REQ-' followed by the id padded to 4 digits.
 *   formatRequestId(42)    -> 'REQ-0042'
 *   formatRequestId(12345) -> 'REQ-12345'
 * Throws an Error with the message 'Id must be a positive whole number'
 * for 0, negative numbers and numbers with decimals.
 */
export function formatRequestId(id: number): string {
  // TODO: implement
  throw new Error('Not implemented');
}

/**
 * Shortens a title to at most maxLength characters.
 * If the title is longer, cut it and end it with '...' so the result
 * is exactly maxLength characters long.
 *   shorten('Broken street light', 10) -> 'Broken ...'
 *   shorten('Pothole', 10)             -> 'Pothole'
 * Leading and trailing spaces are removed first.
 */
export function shorten(title: string, maxLength: number): string {
  // TODO: implement
  throw new Error('Not implemented');
}
