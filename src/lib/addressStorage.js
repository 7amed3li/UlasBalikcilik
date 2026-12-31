// Delivery-address persistence rules. The address is personal data, so
// it is stored on the device ONLY with the customer's explicit opt-in
// ("remember my address"), and a stored copy expires after 90 days.
// Anything saved by the old always-persist behaviour (no consent flag,
// no expiry) is treated as unconsented and dropped, never prefilled.
export const ADDRESS_STORAGE_KEY = "ulas_balik_address";
export const ADDRESS_TTL_MS = 90 * 24 * 60 * 60 * 1000;

const EMPTY = { name: "", address: "", note: "" };

export function serializeAddress(address, consent, now = Date.now()) {
  if (!consent) return null;
  return JSON.stringify({
    name: address?.name || "",
    address: address?.address || "",
    note: address?.note || "",
    consent: true,
    savedAt: now,
    expiresAt: now + ADDRESS_TTL_MS,
  });
}

// Returns { address, consent } for a usable saved copy, or null when
// there is nothing consented and unexpired to prefill.
export function parseSavedAddress(raw, now = Date.now()) {
  if (!raw) return null;
  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!saved || typeof saved !== "object") return null;
  if (saved.consent !== true) return null;
  if (!Number.isFinite(saved.expiresAt) || saved.expiresAt <= now) return null;
  return {
    address: {
      name: typeof saved.name === "string" ? saved.name : EMPTY.name,
      address: typeof saved.address === "string" ? saved.address : EMPTY.address,
      note: typeof saved.note === "string" ? saved.note : EMPTY.note,
    },
    consent: true,
    expiresAt: saved.expiresAt,
  };
}
