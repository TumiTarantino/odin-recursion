/*
    Fibonacci sequence is a sequence in which each element is the sum of the two elements that precede it.
    0,1,1,2,3,5,8,13...

    Formula: F(n) = F(n-1) + F(n-2) for n > 1

    Debugging:

*/

function fibonacci(num){
    if(num === 1){
        return [0,1]
    }
    //Oth and 1st terms of fib, how to calculate the 2nd term? its 1 (0+1);
    let fiArray = [0,1];

    //i should probably start at 2 since we already have the first two indexes 
    for(let i = 2; i < num; i++){
        let nextTerm = fiArray[i-1] + fiArray[i-2];
        fiArray.push(nextTerm);
    }
    return fiArray;
}

function fibonacciRecursive(num){
    if(num < 2){
        return num;
    }
    else{
        return fibonacciRecursive(num-1) + fibonacciRecursive(num - 2)
    }
}

function fibRecursiveArray(indexes){
    let fiArray = [];
    for(let i = 0; i < indexes; i++){
        fiArray.push(fibonacciRecursive(i));
    }
    return fiArray;
}
    
export {fibonacci, fibonacciRecursive, fibRecursiveArray}