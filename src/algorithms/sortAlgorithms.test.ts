import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import type { Bar } from "@/utils/types";
import { ANIMATION_ACTION } from "@/utils/constants";
import bubbleSort from "./bubbleSort";
import insertionSort from "./insertionSort";
import selectionSort from "./selectionSort";
import quickSort from "./quickSort";
import heapSort from "./heapSort";
import mergeSort from "./mergeSort";

// A shuffled set of distinct values for every algorithm to sort.
const VALUES = [42, 17, 8, 99, 23, 4, 76, 31, 55, 12, 88, 3, 61, 29, 70];
const EXPECTED = [...VALUES].sort((a, b) => a - b);

const makeBars = (): Bar[] => VALUES.map((value) => ({ value, color: "" }));
const values = (bars: Bar[]) => bars.map((b) => b.value);

describe("in-place sorting algorithms", () => {
  // The algorithms pause with setTimeout to animate; fake timers let us drain
  // every pending delay (including quickSort's un-awaited recursive calls).
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  const runToCompletion = async (start: () => Promise<unknown>) => {
    const done = start();
    await vi.runAllTimersAsync();
    await done;
  };

  it("bubbleSort sorts the collection ascending", async () => {
    const bars = makeBars();
    await runToCompletion(() => bubbleSort(bars));
    expect(values(bars)).toEqual(EXPECTED);
  });

  it("insertionSort sorts the collection ascending", async () => {
    const bars = makeBars();
    await runToCompletion(() => insertionSort(bars));
    expect(values(bars)).toEqual(EXPECTED);
  });

  it("selectionSort sorts the collection ascending", async () => {
    const bars = makeBars();
    await runToCompletion(() => selectionSort(bars));
    expect(values(bars)).toEqual(EXPECTED);
  });

  it("quickSort sorts the collection ascending", async () => {
    const bars = makeBars();
    await runToCompletion(() => quickSort(bars, 0, bars.length - 1));
    expect(values(bars)).toEqual(EXPECTED);
  });

  it("heapSort sorts the collection ascending", async () => {
    const bars = makeBars();
    await runToCompletion(() => heapSort(bars));
    expect(values(bars)).toEqual(EXPECTED);
  });
});

describe("mergeSort", () => {
  // mergeSort does not mutate its input; it returns an ordered animation list.
  // Applying the overwrite steps reconstructs the sorted collection.
  it("produces animations that sort the collection ascending", () => {
    const bars = makeBars();
    const result = values(bars);
    const animations = mergeSort(bars);

    for (const step of animations) {
      if (step.action === ANIMATION_ACTION.OVERWRITE && "value" in step) {
        result[step.idx1] = step.value;
      }
    }

    expect(result).toEqual(EXPECTED);
  });
});
