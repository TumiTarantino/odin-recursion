import {fibonacci, fibonacciRecursive, fibRecursiveArray} from "./fibonacci.js"

test("expect an array of first 8 fib numbers", () => {
    expect(fibonacci(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13])
})

test("expect an array of first 8 fib numbers", () => {
    expect(fibRecursiveArray(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13])
})


