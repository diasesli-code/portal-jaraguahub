const express = require('express');
const path = require('path');

const app = express();

// Redirecionamento permanente (301) de www para o domínio principal
app.use((req, res, next) => {
  const host = (req.headers.host || '').toLowerCase();
  if (host.startsWith('www.')) {
    const dominioSemWww = host.replace(/^www\./, '');
    return res.redirect(301, `https://${dominioSemWww}${req.originalUrl}`);
  }
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/ads.txt', (req, res) => {
  res.type('text/plain');
  res.send("google.com, pub-8825698523285344, DIRECT, f08c47fec0942fa0");
});

app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send("User-agent: *\nAllow: /\nSitemap: https://jaraguahub.com.br/sitemap.xml");
});

app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://jaraguahub.com.br/</loc>
    <priority>1.0</priority>
  </url>
</urlset>`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Portal Jaraguá Hub rodando na porta ${PORT}`);
});
