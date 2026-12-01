import { describe, it, expect, vi } from "vitest";
import {
  bubbleSort,
  insertionSort,
  selectionSort,
  mergeSort,
  quickSort,
  heapSort,
  getSortingAlgorithm,
} from "../sorting/index.jsx";

const sortingAlgorithms = [
  ["bubble-sort", bubbleSort],
  ["insertion-sort", insertionSort],
  ["selection-sort", selectionSort],
  ["merge-sort", mergeSort],
  ["quick-sort", quickSort],
  ["heap-sort", heapSort],
];

describe("sorting algorithms", () => {
  it.each(sortingAlgorithms)(
    "%s sorts an array in ascending order",
    async (slug, sortFn) => {
      expect(getSortingAlgorithm(slug)).toBe(sortFn);

      const input = [42, 7, 19, 3, 25, 11];
      const setArray = vi.fn();
      const setCurrentIndex = vi.fn();
      const setCompareIndex = vi.fn();

      const result = await sortFn(
        input,
        setArray,
        setCurrentIndex,
        setCompareIndex,
        () => 100,
        () => true,
        true
      );

      expect(result).toEqual([3, 7, 11, 19, 25, 42]);
    }
  );

  it.each(sortingAlgorithms)(
    "%s sorts an array in descending order",
    async (_slug, sortFn) => {
      const input = [42, 7, 19, 3, 25, 11];
      const setArray = vi.fn();
      const setCurrentIndex = vi.fn();
      const setCompareIndex = vi.fn();

      const result = await sortFn(
        input,
        setArray,
        setCurrentIndex,
        setCompareIndex,
        () => 100,
        () => true,
        false
      );

      expect(result).toEqual([42, 25, 19, 11, 7, 3]);
    }
  );
});
