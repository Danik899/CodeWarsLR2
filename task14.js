function isCircleSorted(numbers) {
  let decreases = 0;
  
  for (let i = 0; i < numbers.length; i++) {
    const current = numbers[i];
    const next = numbers[(i + 1) % numbers.length];
    
    if (current > next) {
      decreases++;
      if (decreases > 1) return false;
    }
  }
  
  return true;
}
