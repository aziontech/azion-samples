export default defineEventHandler((event) => {
  const ipHeader = getRequestHeader(event, 'x-forwarded-for');
  const ip = ipHeader ? ipHeader.split(',')[0].trim() : '-';
  const userAgentHeader = getRequestHeader(event, 'user-agent');
  const ua = userAgentHeader ? decodeURIComponent(userAgentHeader) : '-';

  return {
    ip,
    ua,
    generatedAt: new Date().toISOString(),
  };
});
