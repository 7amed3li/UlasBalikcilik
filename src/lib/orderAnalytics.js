// Order-value analytics payloads (GA4 ecommerce shape, TRY always:
// the WhatsApp order settles in lira whatever the display currency).
// Pure builders so the exact value/items maths is unit-testable and
// begin_checkout and the WhatsApp order click can never disagree.

const round2 = (n) => Math.round(Number(n) * 100) / 100;

export function cartAnalyticsItems(cart, getName, getPrice) {
  return (cart || [])
    .map((item) => {
      const price = Number(getPrice(item));
      if (!(price > 0) || !(item.qty > 0)) return null;
      return {
        item_id: item.id,
        item_name: getName(item.id),
        price: round2(price),
        quantity: item.qty,
      };
    })
    .filter(Boolean);
}

// discount: calculateWhatsAppDiscount result ({ subtotalTRY,
// discountTRY, payableTRY, qualifies, percent }) or null when a price
// is unavailable, in which case no value is invented.
export function orderValueParams({ cart, discount, branch, language, getName, getPrice }) {
  const items = cartAnalyticsItems(cart, getName, getPrice);
  const itemsCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const params = {
    language,
    branch: branch || undefined,
    items_count: itemsCount,
    currency: "TRY",
  };
  if (discount && Number.isFinite(discount.payableTRY)) {
    params.value = round2(discount.payableTRY);
    params.subtotal = round2(discount.subtotalTRY);
    params.discount_amount = round2(discount.discountTRY || 0);
    params.discount_applied = Boolean(discount.qualifies);
    params.ecommerce = {
      currency: "TRY",
      value: params.value,
      items,
    };
  }
  return params;
}

export function addToCartParams({ item, name, price, language }) {
  const value = round2(price);
  return {
    language,
    currency: "TRY",
    value,
    ecommerce: {
      currency: "TRY",
      value,
      items: [{ item_id: item.id, item_name: name, price: value, quantity: 1 }],
    },
  };
}
