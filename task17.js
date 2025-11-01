function cache(func) {
  const cacheMap = new Map();
  
  return (...args) => {
    const key = JSON.stringify(args);
    return cacheMap.has(key) ? cacheMap.get(key) : cacheMap.set(key, func(...args)).get(key);
  };
}