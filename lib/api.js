const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8800/api";

async function apiFetch(path, { params, ...options } = {}) {
  const url = new URL(`${API_BASE}${path}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, value);
      }
    });
  }

  const res = await fetch(url.toString(), {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    // Listings change often enough that a stale cache is worse than a fresh fetch.
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.success === false) {
    throw new Error(data?.message || `Request to ${path} failed`);
  }
  return data;
}

export function searchListings(filters = {}) {
  return apiFetch("/public/listings", { params: filters });
}

export function getListingDetail(unitId) {
  return apiFetch(`/public/listings/detail/${unitId}`);
}

export function submitListingLead(payload) {
  return apiFetch("/public/listings/leads", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
