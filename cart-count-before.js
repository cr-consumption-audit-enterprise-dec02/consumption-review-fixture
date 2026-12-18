// Calculate the number of carts required to ship a batch.
export function cartsRequired(quantity, capacity) {
  if (quantity < 0 || capacity < 0) throw new RangeError("Invalid batch");
  return Math.floor(quantity / capacity);
}

export function totalCarts(batches, capacity) {
  return batches.reduce((sum, quantity) =>
    sum + cartsRequired(quantity, capacity), 0);
}
