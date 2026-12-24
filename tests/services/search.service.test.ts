import { describe, expect, it } from 'vitest';
import { SearchService } from '../../src/services/search.service.js';

describe('SearchService', () => {
  it('extracts non-empty, trimmed heading text', () => {
    const service = new SearchService();

    expect(service.parseResponse(
      '<h3> Tickets &amp; routes </h3><h3>   </h3><h3>PNR status</h3>',
    )).toEqual([
      { text: 'Tickets & routes' },
      { text: 'PNR status' },
    ]);
  });
});
