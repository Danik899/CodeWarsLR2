function wave(text)
{
  const result = [];
  
  for (let i = 0; i < text.length; i++)
  {
    const char = text[i];
    if (char === ' ') continue;
    
    const waveString = `${text.slice(0, i)}${char.toUpperCase()}${text.slice(i + 1)}`;
    result.push(waveString);
  }
  
  return result;
}