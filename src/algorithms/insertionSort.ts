import type { Bar } from "@/utils/types";
import { COLORS } from "@/utils/constants";

const insertionSort = async (collection: Bar[]) => {
  // change the color to primary to start sorting algorithm
  collection.forEach((num, index) => {
    collection[index] = { value: num.value, color: COLORS.PRIMARY };
  });

  for (let i = 1; i < collection.length; i++) {
    let j = i;

    // highlight the values that are being compared
    const { value: a } = collection[j];
    const { value: b } = collection[j - 1];
    collection[j] = { value: a, color: COLORS.COMPARE };
    collection[j - 1] = { value: b, color: COLORS.COMPARE };

    // pauses the event loop to better visualize the algo
    await new Promise((resolve) => setTimeout(resolve, 30));

    // If the second value is greater than the first
    while (j > 0 && collection[j].value < collection[j - 1].value) {
      // swap the values
      const { value: a } = collection[j];
      const { value: b } = collection[j - 1];
      collection[j] = { value: b, color: COLORS.SORTED };
      collection[j - 1] = { value: a, color: COLORS.COMPARE };

      // highlight the next value to compare to
      if (collection[j - 2]) {
        const { value } = collection[j - 2];
        collection[j - 2] = { value, color: COLORS.COMPARE };
      }

      // pauses the event loop to better visualize the algo
      await new Promise((resolve) => setTimeout(resolve, 30));

      j -= 1;
    }

    // pauses the event loop to better visualize the algo
    await new Promise((resolve) => setTimeout(resolve, 30));

    // sets colors to sorted
    if (collection[j]) {
      const { value: a } = collection[j];
      collection[j] = { value: a, color: COLORS.SORTED };
    }
    if (collection[j - 1]) {
      const { value: b } = collection[j - 1];
      collection[j - 1] = { value: b, color: COLORS.SORTED };
    }
  }
};

export default insertionSort;
