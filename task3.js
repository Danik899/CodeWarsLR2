function whatCentury(yearStr) {
  const yearNum = parseInt(yearStr, 10);
  const centVal = Math.ceil(yearNum / 100);

  let ending = 'th';
  if (centVal % 100 < 11 || centVal % 100 > 13) {
    switch (centVal % 10) {
      case 1: ending = 'st'; break;
      case 2: ending = 'nd'; break;
      case 3: ending = 'rd'; break;
    }
  }

  return `${centVal}${ending}`;
}
