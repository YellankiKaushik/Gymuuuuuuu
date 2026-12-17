export type PlateUnit = "kg" | "lb";

export type PlateLoadResult = {
  loadedTotal: number;
  platesPerSide: { weight: number; count: number }[];
};

export function calculateSymmetricPlateLoad(
  targetTotal: number,
  barWeight: number,
  availablePlateWeights: readonly number[],
): PlateLoadResult | null {
  if (
    !Number.isFinite(targetTotal) ||
    !Number.isFinite(barWeight) ||
    targetTotal < barWeight ||
    barWeight <= 0 ||
    targetTotal > 1000 ||
    barWeight > 1000 ||
    Math.abs(targetTotal * 1000 - Math.round(targetTotal * 1000)) > 1e-7 ||
    Math.abs(barWeight * 1000 - Math.round(barWeight * 1000)) > 1e-7 ||
    availablePlateWeights.some(
      (weight) =>
        !Number.isFinite(weight) ||
        weight <= 0 ||
        weight > 1000 ||
        Math.abs(weight * 1000 - Math.round(weight * 1000)) > 1e-7,
    )
  )
    return null;

  const unitsPerWeight = 1000;
  const targetUnits = Math.round(targetTotal * unitsPerWeight);
  const barUnits = Math.round(barWeight * unitsPerWeight);
  const capacity = Math.floor((targetUnits - barUnits) / 2);
  const options = [
    ...new Set(
      availablePlateWeights.map((weight) =>
        Math.round(weight * unitsPerWeight),
      ),
    ),
  ].sort((a, b) => b - a);

  const reachable = new Uint8Array(capacity + 1);
  const previous = new Int32Array(capacity + 1);
  const usedWeight = new Int32Array(capacity + 1);
  reachable[0] = 1;
  for (let amount = 1; amount <= capacity; amount++) {
    for (const weight of options) {
      if (weight <= amount && reachable[amount - weight]) {
        reachable[amount] = 1;
        previous[amount] = amount - weight;
        usedWeight[amount] = weight;
        break;
      }
    }
  }

  let loadedPerSide = capacity;
  while (loadedPerSide > 0 && !reachable[loadedPerSide]) loadedPerSide--;
  const counts = new Map<number, number>();
  for (let amount = loadedPerSide; amount > 0; amount = previous[amount]!) {
    const weight = usedWeight[amount]!;
    counts.set(weight, (counts.get(weight) ?? 0) + 1);
  }
  const platesPerSide: PlateLoadResult["platesPerSide"] = [...counts]
    .sort(([a], [b]) => b - a)
    .map(([weight, count]) => ({ weight: weight / unitsPerWeight, count }));
  return {
    loadedTotal: (barUnits + 2 * loadedPerSide) / unitsPerWeight,
    platesPerSide,
  };
}
