export const config = {
  matcher: '/',
};

export default function middleware(request) {
  const ua = request.headers.get('user-agent') || '';
  const isBot = /facebookexternalhit|Facebot|WhatsApp|Twitterbot|TelegramBot|LinkedInBot/i.test(ua);

  if (isBot) {
    const url = new URL('/api/og', request.url);
    return fetch(url, { headers: { 'user-agent': 'internal' } });
  }
}
