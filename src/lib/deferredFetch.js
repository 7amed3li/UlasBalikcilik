// When the browser may spend a request on prices/rates.
//
// Prices: the first HTML already carries the database prices
// (RootShell server seed), so a visitor who never interacts needs no
// /api/prices request at all; the refresh waits for the first
// interaction. Only when the server seed is empty (database hiccup at
// render time) does the browser fetch immediately, so prices are
// never left blank waiting for a tap that may not come.
//
// Rates: TRY is the settlement and default display currency, so
// exchange rates are fetched only for a non-TRY display currency,
// on interaction or on the currency switch itself. A TRY visitor
// costs zero /api/rates requests and no 5-minute interval.
export function shouldFetchPricesImmediately(initialPrices) {
  return !initialPrices || Object.keys(initialPrices).length === 0;
}

export function shouldFetchRates(currency) {
  return Boolean(currency) && currency !== "TRY";
}

export const FIRST_INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart"];
