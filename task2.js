function ipv4Parser(addr, netmask) {
  const toNums = str => str.split('.').map(Number);

  const ip = toNums(addr);
  const mask = toNums(netmask);

  const net = ip.map((v, i) => v & mask[i]);
  const host = ip.map((v, i) => v & ~mask[i] & 255);

  return [net.join('.'), host.join('.')];
}
