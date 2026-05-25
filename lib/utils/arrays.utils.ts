export const reorder = <Item>(
  items: ReadonlyArray<Item>,
  fromIndex: number,
  toIndex: number,
): ReadonlyArray<Item> => {
  const without = items.filter((_unused, index) => index !== fromIndex);
  const moved = items[fromIndex];
  if (moved === undefined) {
    return items;
  }
  return [...without.slice(0, toIndex), moved, ...without.slice(toIndex)];
};
