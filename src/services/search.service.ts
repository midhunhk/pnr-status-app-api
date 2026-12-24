import { AxiosRequestConfig } from 'axios';
import { parse } from 'node-html-parser';
import { ServiceProvider } from './base.service.js';

export class SearchService implements ServiceProvider {
  name = 'search-service';

  getConfig(query: string): AxiosRequestConfig {
    const getUrl = `https://www.google.ca/search?source=hp&q=${encodeURIComponent(query)}`;
    return {
      method: 'get',
      url: getUrl,
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    };
  }

  parseResponse(response: unknown): Array<{ text: string }> {
    const htmlContent = typeof response === 'string' ? response : String(response);
    const root = parse(htmlContent);
    return root.querySelectorAll('h3')
      .map((element) => element.text.trim())
      .filter(Boolean)
      .map((text) => ({ text }));
  }
}

export default new SearchService();
