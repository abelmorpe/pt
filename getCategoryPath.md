# getCategoryPath

Recursively searches a category tree and returns the full path to a matching category.

## Usage

```ts
import { getCategoryPath, Category } from './getCategoryPath';

const categories: Category[] = [
  {
    name: 'electronics',
    subcategories: [
      { name: 'phones', subcategories: [] }
    ]
  }
];

getCategoryPath(categories, 'phones'); // '/electronics/phones'
getCategoryPath(categories, 'missing'); // undefined
```

## Running the tests

```bash
npm test -- getCategoryPath
```