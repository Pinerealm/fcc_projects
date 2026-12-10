function rangeOfNumbers(startNum, endNum) {
  let rangeArray = [];
  if (startNum > endNum) {
    return [];
  } else {
    rangeArray = rangeOfNumbers(startNum + 1, endNum);
    rangeArray.unshift(startNum);
    return rangeArray;
  }
}

console.log(rangeOfNumbers(5, 5));
