// The dishes on the 3D table. Names must match the menu in site.ts, which also gives price and veg mark.
import { PLACE } from "./site";

const SPREAD = [
  ["handi", "Mutton handi", "Slow cooked in copper, served bubbling"],
  ["tikka", "Paneer tikka", "Straight off the hot iron plate"],
  ["biryani", "Chicken biryani", "Saffron rice, opened at your table"],
  ["dal", "Dal makhani", "Simmered all day, finished with cream"],
  ["chicken65", "Chicken 65", "Crisp, red and sizzling"],
  ["naan", "Butter naan", "From the tandoor, butter still melting"],
  ["curry", "Chicken curry", "A full kadai for the middle of the table"],
  ["jamun", "Gulab jamun (2)", "Warm, in saffron syrup"],
] as const;

export type DishId = (typeof SPREAD)[number][0];

const menu = PLACE.menu.flatMap((g) => g.items);

export const DISHES = SPREAD.flatMap(([id, name, note]) => {
  const item = menu.find((i) => i.name === name);
  return item ? [{ id, name, note, price: item.price, veg: item.veg }] : [];
});
