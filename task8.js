function expandedForm(number)
{
  const digits = String(number).split('');
  const expanded = [];
  
  for (let i = 0; i < digits.length; i++)
  
  {
    const power = digits.length - i - 1;
    const value = digits[i] * (10 ** power);
    if (value !== 0) {
      expanded.push(value);
    }
  }
  
  return expanded.join(' + ');
}
