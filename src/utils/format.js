export const CATEGORIES = ['cardio', 'fuerza', 'hiit', 'flexibilidad'];

const CATEGORY_LABELS = {
  cardio: 'Cardio',
  fuerza: 'Fuerza',
  hiit: 'HIIT',
  flexibilidad: 'Flexibilidad'
};

// Devuelve el nombre legible de una categoría (o la misma categoría si no existe)
export function categoryLabel(category) {
  return CATEGORY_LABELS[category] ?? category;
}

// Convierte minutos a un texto como "30 min" o "1 h 05 min"
export function formatDuration(minutes) {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, '0');
  return `${hours} h ${rest} min`;
}
