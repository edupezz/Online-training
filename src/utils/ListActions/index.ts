export class ListActions {
  static handlerRemoveAt<T>(indexToBeRemoved: number, list: T[]) {
    return list.filter((_, index) => index !== indexToBeRemoved);
  }
  static moveByIndex<T>(currentIndex: number, newIndex: number, list: T[]) {
    if (currentIndex === newIndex) return;
    const newList = [] as T[];
    list.forEach((item, index) => {
      if (index === newIndex)
        newList.push({ ...list[currentIndex], order: index + 1 });
      else {
        if (currentIndex !== index) newList.push({ ...item, order: index + 1 });
        if (currentIndex === index) {
          newList.push({ ...list[newIndex], order: index + 1 });
        }
      }
    });
    return newList;
  }

  static updateByIndex<T>(
    index: number,
    content: T,
    list: T[],
    overwrite?: boolean
  ) {
    return list.map((item, itemIndex) => {
      if (itemIndex === index)
        return overwrite ? { ...content } : { ...item, ...content };
      return item;
    });
  }

  static removeByIndex<T>(index: number, list: T[]) {
    return list.filter((_, itemIndex) => itemIndex !== index);
  }
  static removeBy<T>(key: keyof T, value: T[typeof key], list: T[]) {
    return list.filter((item) => item[key] !== value);
  }

  static moveByDirection<T>(
    index: number,
    direction: "up" | "down",
    list: T[]
  ) {
    if (direction === "up")
      return ListActions.moveByIndex<T>(index, index - 1, list);
    return ListActions.moveByIndex<T>(index, index + 1, list);
  }

  static randomize<T>(array: T[]) {
    let itens = [...array];
    const newItens = [];
    while (itens.length > 0) {
      const randomIndex = Math.floor(Math.random() * itens.length);
      newItens.push(itens[randomIndex]);
      itens = itens.filter((_, index) => index !== randomIndex);
    }
    return newItens;
  }
}
