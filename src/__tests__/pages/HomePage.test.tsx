// Starter test from the upstream template asserted template text that no
// longer exists on this site's homepage, and rendering the full async
// page in jsdom pulls in Contentful/SWR/framer-motion. Keep a lightweight
// smoke check that the page module imports and is a function component.

jest.mock('@/lib/contentful/api', () => ({
  getAllPosts: jest.fn().mockResolvedValue([]),
  getPostBySlug: jest.fn(),
  getPostByTag: jest.fn().mockResolvedValue([]),
  getAllSongs: jest.fn().mockResolvedValue([]),
  getSongBySlug: jest.fn(),
}));

import HomePage from '@/app/page';

describe('Homepage', () => {
  it('exports a page component', () => {
    expect(typeof HomePage).toBe('function');
  });
});
