function longest(strings, position) {
  return strings
    .map((text, idx) => ({ text, length: text.length, idx }))
    .sort((a, b) => b.length - a.length || a.idx - b.idx)
    [position - 1].text;
}
