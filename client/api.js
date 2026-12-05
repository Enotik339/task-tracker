async function fetchWithRetry(url, options = {}, maxAttempts = 3) {
  const method = (options.method || 'GET').toUpperCase();
  const headers = new Headers(options.headers || {});

  if (method === 'POST' && !headers.has('Idempotency-Key')) {
    headers.set('Idempotency-Key', crypto.randomUUID());
  }

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        signal: controller.signal,
      });

      if (![429, 503, 504].includes(response.status) ||
          attempt === maxAttempts) {
        return response;
      }

      const retryAfter = Number(response.headers.get('Retry-After')) || 1;
      await new Promise((resolve) =>
        setTimeout(resolve, Math.min(retryAfter, 5) * 1000)
      );
    } catch (err) {
      if (attempt === maxAttempts) throw err;

      await new Promise((resolve) =>
        setTimeout(resolve, attempt * 500)
      );
    } finally {
      clearTimeout(timeout);
    }
  }
}

module.exports = { fetchWithRetry };