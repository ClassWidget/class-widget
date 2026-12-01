import zhTW from './locales/zh-TW.json';
import en from './locales/en.json';

function keyPaths(obj: unknown, prefix = ''): string[] {
  if (typeof obj !== 'object' || obj === null) return [prefix];
  return Object.entries(obj as Record<string, unknown>)
    .flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k))
    .sort();
}

describe('locales', () => {
  it('zh-TW and en have identical key sets', () => {
    expect(keyPaths(en)).toEqual(keyPaths(zhTW));
  });
});
