function howManyTimes(startTime, endTime) {
  const SECOND = 1000;
  const HOUR = 3600 * SECOND;
  const HALF_HOUR = 1800 * SECOND;

  const start = parseToUTC(startTime);
  const end = parseToUTC(endTime);
  if (end <= start) return 0;

  const getHourStart = timestamp => timestamp - (timestamp % HOUR);

  let count = 0;

  for (let hourStart = getHourStart(start); hourStart < end; hourStart += HOUR) {
    const hour = new Date(hourStart).getUTCHours();
    const n = hour % 12 === 0 ? 12 : hour % 12;
    const windowStart = Math.max(hourStart, start);
    const windowEnd = Math.min(hourStart + n * SECOND, end);
    
    if (windowEnd > windowStart) {
      count += Math.floor((windowEnd - windowStart) / SECOND);
    }
  }

  let firstHalfMark = getHourStart(start) + HALF_HOUR;
  if (firstHalfMark < start) firstHalfMark += HOUR;
  
  for (let halfMark = firstHalfMark; halfMark < end; halfMark += HOUR) {
    count += 1;
  }

  return count;
}

function parseToUTC(timeString) {
  const [date, time] = timeString.split(' ');
  const [year, month, day] = date.split('-').map(Number);
  const [hours, minutes, seconds] = time.split(':').map(Number);
  return Date.UTC(year, month - 1, day, hours, minutes, seconds);
}
