import { fetchTopTracks } from '../api';

function mockFetchJson(body: unknown, status = 200) {
  global.fetch = jest.fn()
    .mockResolvedValueOnce({
      status: 200,
      ok: true,
      statusText: 'OK',
      json: async () => ({ access_token: 'test-token' }),
    })
    .mockResolvedValue({
      status,
      ok: status >= 200 && status < 300,
      statusText: status === 401 ? 'Unauthorized' : 'OK',
      json: async () => body,
    }) as never;
}

const okTrack = {
  id: 't1',
  name: 'Song One',
  artists: [{ name: 'Artist A' }],
  album: { images: [{ url: 'https://img.example/1.jpg' }] },
  external_urls: { spotify: 'https://open.spotify.com/track/t1' },
};

describe('fetchTopTracks', () => {
  const originalFetch = global.fetch;
  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
  });

  it('maps a valid Spotify response', async () => {
    mockFetchJson({ items: [okTrack] });
    await expect(fetchTopTracks()).resolves.toEqual([
      expect.objectContaining({ id: 't1', title: 'Song One', artist: 'Artist A' }),
    ]);
  });

  it('returns [] when Spotify returns an error object without items (regression: t.map is not a function)', async () => {
    mockFetchJson({ error: { status: 401, message: 'Invalid access token' } }, 401);
    await expect(fetchTopTracks()).resolves.toEqual([]);
  });

  it('returns [] when items is not an array', async () => {
    mockFetchJson({ items: {unexpected: 'object'} });
    await expect(fetchTopTracks()).resolves.toEqual([]);
  });
});
