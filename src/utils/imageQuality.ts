// Mejora la resolución de imágenes de Wikimedia Commons y Unsplash.
// - Convierte archivos sueltos a miniaturas de alta resolución (thumb).
// - Sube el ancho solicitado en miniaturas existentes.
// - Añade parámetros de calidad a Unsplash.
export function enhanceImageUrl(url: string, targetWidth = 1920): string {
  if (!url) return url;

  // Wikimedia Commons
  if (url.includes('upload.wikimedia.org')) {
    // Caso 1: ya es miniatura (contiene /thumb/ y Npx-)
    if (url.includes('/thumb/')) {
      return url.replace(/\/\d+px-/, `/${targetWidth}px-`);
    }
    // Caso 2: archivo suelto -> convertir a miniatura de alta resolución
    const match = url.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/)(.+)$/);
    if (match) {
      const base = match[1];
      const rest = match[2]; // e.g. "2/27/Capillas_de_M%C3%A1rmol_adentro.JPG"
      const filename = rest.split('/').pop() || '';
      return `${base}thumb/${rest}/${targetWidth}px-${filename}`;
    }
  }

  // Unsplash
  if (url.includes('images.unsplash.com')) {
    // Asegura un ancho alto y calidad
    const u = new URL(url);
    u.searchParams.set('w', String(targetWidth));
    u.searchParams.set('q', '85');
    u.searchParams.set('auto', 'format');
    u.searchParams.set('fit', 'crop');
    return u.toString();
  }

  return url;
}

export function enhanceImages(images: { url: string; [k: string]: any }[] | undefined, targetWidth = 1920) {
  if (!images) return images;
  return images.map((img) => ({ ...img, url: enhanceImageUrl(img.url, targetWidth) }));
}
