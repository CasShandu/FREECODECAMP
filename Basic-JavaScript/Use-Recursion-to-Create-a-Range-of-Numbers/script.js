function rangeOfNumbers(startNum, endNum) {
    if (endNum < startNum) {
      return []; // DONT DO ANYTHING //
    } else {
      const numbers = rangeOfNumbers(startNum, endNum - 1);
      numbers.push(endNum);
      return numbers;
    }
  }
