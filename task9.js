function solution(inputString) {
  const paddedString = inputString.length % 2 !== 0 ? inputString + '_' : inputString;
  const pairs = [];
  
  for (let i = 0; i < paddedString.length; i += 2) {
    pairs.push(paddedString.substring(i, i + 2));
  }
  
  return pairs;
}