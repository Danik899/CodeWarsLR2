function findMissing(arr) {
  arr.sort((a, b) => a - b);

  const size = arr.length + 1;
  const step = (arr.at(-1) - arr[0]) / (size - 1);

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i + 1] - arr[i] !== step) {
      return arr[i] + step;
    }
  }

  return null;
}
