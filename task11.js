function domainName(url) {
  const cleanUrl = url.replace(/^https?:\/\//, '').replace(/^www\./, '');
  return cleanUrl.split('.')[0];
}
