export default function handler(req, res) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>StreamVue</title>
  <meta name="description" content="Watch trending movies and shows on StreamVue." />

  <meta property="og:site_name" content="StreamVue" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://short-streaming.vercel.app/" />
  <meta property="og:title" content="StreamVue" />
  <meta property="og:description" content="Watch trending movies and shows on StreamVue." />
  <meta property="og:image" content="https://short-streaming.vercel.app/og.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
</head>
<body></body>
</html>`;

  res.status(200);
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Accept-Ranges", "none");
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600");
  res.send(html);
}
