export function parseDireccionMeta(raw) {
  const v = String(raw ?? "")
    .trim()
    .toLowerCase();
  return v === "abajo" ? "abajo" : "arriba";
}

export function labelDireccionMeta(direccion) {
  return parseDireccionMeta(direccion) === "abajo"
    ? "Mejor hacia abajo"
    : "Mejor hacia arriba";
}

/**
 * ¿La pendiente de tendencia va en la dirección deseada?
 * null = sin dato / plana
 */
export function tendenciaEsFavorable(pendiente, direccion) {
  if (pendiente == null || !Number.isFinite(pendiente)) return null;
  if (Math.abs(pendiente) < 1e-9) return null;
  const dir = parseDireccionMeta(direccion);
  return dir === "arriba" ? pendiente > 0 : pendiente < 0;
}
