/*
    This is the recursive version
    Base case would be if the array is empty or has one element
    if the lowest(index) is equal to 
    if the lowest(index) is less than the highest(index) continue the function

    ##################Code Notes#############################
    firstIndex and mid is for the first half
    midSecond and lastIndex is for the second half
*/

function merge(arr1,arr2){
    let mergedArray = [];
    let i = 0;
    let j = 0;
    let smallest = null;
    while(i < arr1.length && j < arr2.length){
        
        if(arr1[i] < arr2[j]){
            smallest = arr1[i];
            mergedArray.push(smallest);
            i++;
        }
        else{
            smallest = arr2[j];
            mergedArray.push(smallest);
            j++;
        }
    }
    while(i < arr1.length){
        smallest = arr1[i];
        mergedArray.push(smallest);
        i++;
    }
    while(j < arr2.length){
        smallest = arr2[j];
        mergedArray.push(smallest);
        j++;
    }
    return mergedArray;
}

function mergeSort(arr){
    //Duh, might be base case idk
    if(arr.length === 0 || arr.length === 1){
        return arr;
    }
    let mergeSortedArray = [];

    let firstIndex = 0;
    let lastIndex = arr.length - 1
    let mid = Math.trunc((firstIndex + lastIndex)/2);
    //If array is odd
    let midSecond = mid + 1;

    //Start of mergeSort
    let firstHalf = mergeSort(arr.slice(firstIndex,mid+1));
    let secondHalf = mergeSort(arr.slice(midSecond, lastIndex+1));
    mergeSortedArray = merge(firstHalf,secondHalf)

    return mergeSortedArray;
}

export {mergeSort}