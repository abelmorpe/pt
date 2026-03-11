import { getCategoryPath } from './getCategoryPath';
import { Category } from './types';

const categories: Category[] = [
  {
    name: 'category1',
    subcategories: [
      { name: 'category2', subcategories: [] },
      {
        name: 'category3',
        subcategories: [
          { name: 'category4', subcategories: [] }
        ]
      }
    ]
  },
  { name: 'category5', subcategories: [] }
];

describe('getCategoryPath', () => {
  test('finds deeply nested category', () => {
    expect(getCategoryPath(categories, 'category4')).toBe('/category1/category3/category4');
  });

  test('finds category at depth 2', () => {
    expect(getCategoryPath(categories, 'category2')).toBe('/category1/category2');
  });

  test('finds root-level category', () => {
    expect(getCategoryPath(categories, 'category5')).toBe('/category5');
  });

  test('returns undefined for non-existent category', () => {
    expect(getCategoryPath(categories, 'categoryX')).toBeUndefined();
  });

  test('returns undefined for empty categories array', () => {
    expect(getCategoryPath([], 'category1')).toBeUndefined();
  });
});
