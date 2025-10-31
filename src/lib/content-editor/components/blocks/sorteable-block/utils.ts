import { gerateUniqueId } from "@utils/gerateUniquiId";
import { ContentSections } from "@models/Course/ContentSections";

export function sorteableCategoryItensFactory(
  quantity = 1,
  category: Pick<ContentSections.SortingItemCategories, "id">,
  prefix: string = ""
) {
  const itens = [] as ContentSections.SortingItem[];
  for (let index = 0; index < quantity; index++) {
    itens.push({
      id: gerateUniqueId(),
      description: `item ${index + 1} ${prefix}`,
      value: category.id,
    });
  }
  return itens;
}

export function sorteableCategoryFactory(quantity: number = 1) {
  const categories = [] as ContentSections.SortingItemCategories[];
  for (let index = 0; index < quantity; index++) {
    const id = gerateUniqueId();
    categories.push({
      id,
      label: `New Category ${index + 1}`,
      items: sorteableCategoryItensFactory(3, { id }, `- ${index + 1}`),
    });
  }
  return categories;
}
