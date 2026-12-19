import assert from "node:assert/strict";
import { test } from "node:test";
import { bookingMessage, cartLines, cartTotal, changeQty, orderMessage } from "../src/logic.js";

const menu = [{ section: "A", items: [{ name: "Roti", price: 20 }, { name: "Dal", price: 160 }] }];

test("quantity stays between 0 and 20", () => {
  assert.equal(changeQty({}, "Roti", -1).Roti, 0);
  assert.equal(changeQty({ Roti: 20 }, "Roti", 1).Roti, 20);
});

test("order lines, total and message", () => {
  const lines = cartLines(menu, { Roti: 3, Dal: 0 });
  assert.equal(cartTotal(lines), 60);
  assert.equal(orderMessage("The Family Table", lines, { name: " Ravi ", note: "" }),
    "Order for The Family Table\nName: Ravi\n3 x Roti = Rs 60\nTotal: Rs 60");
});

test("booking message", () => {
  assert.equal(bookingMessage("The Family Table", { name: "Ravi", people: "4", date: "2026-12-20", time: "20:00" }),
    "Table booking for The Family Table\nName: Ravi\nPeople: 4\nDate: 20-12-2026\nTime: 20:00");
});
