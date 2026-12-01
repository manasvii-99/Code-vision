import { describe, it, expect, vi } from "vitest";
import {
  linearSearch,
  binarySearch,
  jumpSearch,
  interpolationSearch,
  getSearchAlgorithm,
} from "../searching/index.jsx";

const searchAlgorithms = [
  ["linear-search", linearSearch],
  ["binary-search", binarySearch],
  ["jump-search", jumpSearch],
  ["interpolation-search", interpolationSearch],
];

describe("searching algorithms", () => {
  it.each(searchAlgorithms)(
    "%s finds an existing target in a sorted array",
    async (slug, searchFn) => {
      expect(getSearchAlgorithm(slug)).toBe(searchFn);

      const input = [4, 10, 18, 23, 35, 47, 59];
      const setCurrentIndex = vi.fn();

      const index = await searchFn(
        input,
        35,
        setCurrentIndex,
        () => true,
        () => 100
      );

      expect(index).toBe(4);
    }
  );

  it.each(searchAlgorithms)(
    "%s returns -1 when target is not present",
    async (_slug, searchFn) => {
      const input = [4, 10, 18, 23, 35, 47, 59];
      const setCurrentIndex = vi.fn();

      const index = await searchFn(
        input,
        99,
        setCurrentIndex,
        () => true,
        () => 100
      );

      expect(index).toBe(-1);
    }
  );
});
