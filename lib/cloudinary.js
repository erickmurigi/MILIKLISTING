// Injects on-the-fly Cloudinary delivery transformations before handing the
// URL to next/image. Handles quality, format, smart crop, and sharpening.
// No-ops for non-Cloudinary URLs.
export function cloudinaryUrl(url, { width, height, crop = "fill", quality = "auto:good" } = {}) {
  const raw = String(url || "");
  if (!raw.includes("res.cloudinary.com") || !raw.includes("/upload/")) return raw;

  const parts = [
    `q_${quality}`,   // auto:good — better quality than default auto:eco
    "f_auto",         // WebP / AVIF for supported browsers
    "fl_progressive", // progressive render — perceived faster load
  ];

  if (width)  parts.push(`w_${Math.round(width)}`);
  if (height) parts.push(`h_${Math.round(height)}`);

  if (width || height) {
    parts.push(`c_${crop}`);
    parts.push("g_auto"); // AI-aware crop — keeps subject in frame, not just center
  }

  parts.push("e_sharpen:35"); // compensate for downscaling softness

  return raw.replace("/upload/", `/upload/${parts.join(",")}/`);
}
