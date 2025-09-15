export const slugify = (str) => {
  return str
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/--+/g, "-");
}

export const looksLikeImageUrl = (url) => {
  try {
    const parsed = new URL(url);
    return /\.(jpe?g|png|gif|webp|avif|svg)$/i.test(parsed.pathname);
  } catch {
    return false;
  }
}

export const validateImageUrl = (url) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}