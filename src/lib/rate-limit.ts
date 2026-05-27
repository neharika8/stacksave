const requests = new Map<string, number[]>();

export function rateLimit(ip: string) {
  const now = Date.now();

  const windowMs = 60 * 1000;

  const maxRequests = 10;

  const timestamps = requests.get(ip) || [];

  const filtered = timestamps.filter(
    (time) => now - time < windowMs
  );

  if (filtered.length >= maxRequests) {
    return false;
  }

  filtered.push(now);

  requests.set(ip, filtered);

  return true;
}