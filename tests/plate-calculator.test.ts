import { describe, expect, it } from "vitest";
import { calculateSymmetricPlateLoad } from "../src/features/hubs/plate-calculator";

describe("symmetric plate calculator", () => {
  it("selects the heaviest available combination at or below the target", () => {
    expect(calculateSymmetricPlateLoad(100, 20, [25, 15, 10])).toEqual({
      loadedTotal: 100,
      platesPerSide: [
        { weight: 25, count: 1 },
        { weight: 15, count: 1 },
      ],
    });
  });

  it("loads the heaviest reachable total below a target and handles no plates", () => {
    expect(calculateSymmetricPlateLoad(102, 20, [25, 10])).toEqual({
      loadedTotal: 100,
      platesPerSide: [{ weight: 10, count: 4 }],
    });
    expect(calculateSymmetricPlateLoad(22, 20, [])).toEqual({
      loadedTotal: 20,
      platesPerSide: [],
    });
  });

  it("rejects invalid weights and targets below the bar", () => {
    expect(calculateSymmetricPlateLoad(19, 20, [1])).toBeNull();
    expect(calculateSymmetricPlateLoad(50, 20, [0])).toBeNull();
    expect(calculateSymmetricPlateLoad(50, 20, [2.0004])).toBeNull();
    expect(calculateSymmetricPlateLoad(Number.NaN, 20, [1])).toBeNull();
  });

  it("finds the best combination when largest-first selection would miss it", () => {
    expect(calculateSymmetricPlateLoad(25, 1, [7, 4, 3])).toEqual({
      loadedTotal: 25,
      platesPerSide: [{ weight: 4, count: 3 }],
    });
  });
});
