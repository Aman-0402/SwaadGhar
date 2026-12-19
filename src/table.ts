// Table ordering with no backend: the QR code on a table is just the menu address with ?table=5.
import { href } from "./nav";
import { PLACE } from "./site";
import { tableNumber } from "./logic.js";

const KEY = "swaadghar-table";
const CART = "swaadghar-cart";

/** The table from the address, remembered while the tab stays open. */
function load(): number | null {
  const asked = tableNumber(new URLSearchParams(location.search).get("table"));
  try {
    if (asked) sessionStorage.setItem(KEY, String(asked));
    return asked ?? tableNumber(sessionStorage.getItem(KEY));
  } catch {
    return asked;
  }
}
export const table: number | null = load();

/** The address that a table's QR code holds. */
export const tableUrl = (n: number) => new URL(href(`menu/?table=${n}`), location.origin).href;

/** At a table the order survives a reload or a locked phone. Elsewhere nothing is kept. */
export function savedCart(): Record<string, number> {
  if (!table) return {};
  try {
    const saved = JSON.parse(sessionStorage.getItem(CART) ?? "{}") as Record<string, unknown>;
    const names = PLACE.menu.flatMap((g) => g.items.map((i) => i.name));
    return Object.fromEntries(names.flatMap((n) => (Number.isInteger(saved[n]) && (saved[n] as number) > 0 ? [[n, Math.min(20, saved[n] as number)]] : [])));
  } catch {
    return {};
  }
}

export function saveCart(cart: Record<string, number>) {
  if (!table) return;
  try {
    sessionStorage.setItem(CART, JSON.stringify(cart));
  } catch {
    /* private mode: the order just is not kept */
  }
}

export function leaveTable() {
  try {
    sessionStorage.removeItem(KEY);
    sessionStorage.removeItem(CART);
  } catch {
    /* nothing was stored */
  }
  location.href = href("menu/");
}
