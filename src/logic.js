export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

/** Ordered lines from the menu and a {name: quantity} cart. */
export function cartLines(menu, cart) {
  return menu.flatMap((s) => s.items).filter((i) => cart[i.name] > 0)
    .map((i) => ({ name: i.name, qty: cart[i.name], amount: i.price * cart[i.name] }));
}

export const cartTotal = (lines) => lines.reduce((sum, l) => sum + l.amount, 0);

export const changeQty = (cart, name, delta) => ({ ...cart, [name]: Math.min(20, Math.max(0, (cart[name] ?? 0) + delta)) });

export function orderMessage(place, lines, { name, note }) {
  return [
    `Order for ${place}`,
    `Name: ${name.trim()}`,
    ...lines.map((l) => `${l.qty} x ${l.name} = Rs ${l.amount}`),
    `Total: Rs ${cartTotal(lines)}`,
    note.trim() && `Note: ${note.trim()}`,
  ].filter(Boolean).join("\n");
}

export function bookingMessage(place, { name, people, date, time }) {
  return [
    `Table booking for ${place}`,
    `Name: ${name.trim()}`,
    `People: ${people}`,
    `Date: ${date.split("-").reverse().join("-")}`,
    `Time: ${time}`,
  ].join("\n");
}
