import type { HistoriaConfig, StoryPhoto } from '../config/historiaConfig';

export interface DisplayDimensions {
  /** Relación ancho/alto CSS para el contenedor tras aplicar rotación opcional */
  aspectRatio: number;
  /** Si la foto fue girada ±90°, se intercambian sus proporciones naturales */
  isQuarterTurn: boolean;
}

/**
 * Calcula la relación de aspecto correcta de una fotografía para que jamás se
 * deforme ni se recorten rostros importantes, incluso si se gira ±90° en pantalla.
 */
export function getPhotoDisplayDimensions(photo: Pick<StoryPhoto, 'width' | 'height' | 'rotationDeg'>): DisplayDimensions {
  const safeW = photo.width > 0 ? photo.width : 1;
  const safeH = photo.height > 0 ? photo.height : 1;
  const rotation = photo.rotationDeg ?? 0;
  const isQuarterTurn = rotation === 90 || rotation === -90;
  const aspectRatio = isQuarterTurn ? safeH / safeW : safeW / safeH;
  return { aspectRatio, isQuarterTurn };
}

/**
 * Alterna el estado revelado de una tarjeta de "Pequeñas razones" sin mutar el conjunto previo.
 */
export function toggleRevealedReason(revealedIds: string[], id: string): string[] {
  if (revealedIds.includes(id)) {
    return revealedIds.filter((item) => item !== id);
  }
  return [...revealedIds, id];
}

/**
 * Devuelve el progreso de razones descubiertas.
 */
export function getReasonsProgress(revealedIds: string[], total: number): {
  count: number;
  total: number;
  allRevealed: boolean;
} {
  const safeTotal = Math.max(0, total);
  const uniqueRevealed = new Set(revealedIds);
  const count = Math.min(uniqueRevealed.size, safeTotal);
  return {
    count,
    total: safeTotal,
    allRevealed: safeTotal > 0 && count === safeTotal,
  };
}

/**
 * Navega en círculo dentro de la galería (lightbox) hacia la fotografía anterior o siguiente.
 */
export function getAdjacentPhotoIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) {
    return -1;
  }
  const normalized = ((currentIndex + delta) % total + total) % total;
  return normalized;
}

/**
 * Calcula cuántos párrafos de la carta deben estar visibles dado un paso de animación.
 */
export function clampLetterParagraphCount(step: number, totalParagraphs: number): number {
  if (totalParagraphs <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(step, totalParagraphs));
}

/**
 * Selecciona las fotografías destacadas de la escena final respetando el orden configurado.
 */
export function resolveFeaturedPhotos(config: HistoriaConfig): StoryPhoto[] {
  const byId = new Map(config.storySection.photos.map((photo) => [photo.id, photo]));
  const resolved = config.finaleSection.featuredPhotoIds
    .map((id) => byId.get(id))
    .filter((photo): photo is StoryPhoto => Boolean(photo));
  return resolved.length > 0 ? resolved : config.storySection.photos.slice(0, 3);
}

/**
 * Detecta si la URL incluye ?autostart=1 para entrar directamente a la historia.
 */
export function shouldAutostartFromSearch(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}
