import {mergeSort} from "./merge.js";

test("Testing Empty Array", () => {
    expect(mergeSort([])).toEqual([]);
})
test("Mergesort is 73", () => {
    expect(mergeSort([73])).toEqual([73]);
})
test("MergeSorts sorted array", () => {
    expect(mergeSort([1,2,3,4,5])).toEqual([1,2,3,4,5]);
})
test("Sorts array with two 1s", () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
})
test("Sort unsorted array", () => {
    expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
})