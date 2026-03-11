import { Category } from './types';

export const getCategoryPath = (categories: Category[], categoryName: string, currentPath = ''): string | undefined => {
  for (const category of categories) {
    const newPath = `${currentPath}/${category.name}`;

    if (category.name === categoryName) {
      return newPath;
    }

    const result = getCategoryPath(category.subcategories, categoryName, newPath);
    if (result) return result;
  }
  return undefined;
};
