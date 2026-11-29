import { describe, test, expect } from 'vitest';
import { loadTitle, loadOrNull, loadAll, type RequestClient } from '../src/api';
import { requests } from '../src/test-data';
import type { ServiceRequest } from '../src/types';

/** A fake client: answers after a short delay and remembers the order of calls. */
class FakeClient implements RequestClient {
  calls: number[] = [];

  async getRequest(id: number): Promise<ServiceRequest> {
    this.calls.push(id);
    await new Promise((resolve) => setTimeout(resolve, 10));
    const found = requests.find((r) => r.id === id);
    if (!found) {
      throw new Error(`Request ${id} not found`);
    }
    return found;
  }
}

describe('loadTitle', () => {
  test('returns the title of the loaded request', async () => {
    expect(await loadTitle(new FakeClient(), 2)).toBe('Pothole on Main Street');
  });

  test('rejects when the request does not exist', async () => {
    await expect(loadTitle(new FakeClient(), 999)).rejects.toThrow('Request 999 not found');
  });
});

describe('loadOrNull', () => {
  test('returns the request when it exists', async () => {
    expect((await loadOrNull(new FakeClient(), 3))?.id).toBe(3);
  });

  test('returns null instead of throwing when loading fails', async () => {
    expect(await loadOrNull(new FakeClient(), 999)).toBeNull();
  });
});

describe('loadAll', () => {
  test('returns the requests in the same order as the ids', async () => {
    const result = await loadAll(new FakeClient(), [5, 1, 3]);
    expect(result.map((r) => r.id)).toEqual([5, 1, 3]);
  });

  test('loads the ids one after another, in order', async () => {
    const client = new FakeClient();
    await loadAll(client, [4, 2]);
    expect(client.calls).toEqual([4, 2]);
  });

  test('returns an empty array for no ids', async () => {
    expect(await loadAll(new FakeClient(), [])).toEqual([]);
  });
});
