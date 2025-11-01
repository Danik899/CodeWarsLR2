Array.prototype.square = function() {
  return this.map(number => number ** 2);
};

Array.prototype.cube = function() {
  return this.map(number => number ** 3);
};

Array.prototype.sum = function() {
  return this.reduce((total, number) => total + number, 0);
};

Array.prototype.average = function() {
  return this.length ? this.sum() / this.length : NaN;
};

Array.prototype.even = function() {
  return this.filter(number => number % 2 === 0);
};

Array.prototype.odd = function() {
  return this.filter(number => number % 2 === 1);
};