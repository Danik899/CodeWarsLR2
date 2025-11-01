function bingo(tickets, requiredWins) {
  const winCount = tickets.filter(([str, code]) => 
    Array.from(str).some(char => char.charCodeAt(0) === code)
  ).length;

  return winCount >= requiredWins ? 'Winner!' : 'Loser!';
}