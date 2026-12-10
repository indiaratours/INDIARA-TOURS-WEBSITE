const fs = require('fs');

const langs = ['es', 'en', 'de', 'fr'];

console.log('=== 1. Checking CTA btn_packages ===');
langs.forEach(l => {
  const test = JSON.parse(fs.readFileSync(`./src/locales/${l}/testimonials.json`, 'utf8'));
  const gal = JSON.parse(fs.readFileSync(`./src/locales/${l}/gallery.json`, 'utf8'));
  const ab = JSON.parse(fs.readFileSync(`./src/locales/${l}/about.json`, 'utf8'));
  console.log(`[${l}] Testimonials CTA:`, test.cta.btn_packages);
  console.log(`[${l}] Gallery CTA:`, gal.cta.btn_packages);
  console.log(`[${l}] About CTA:`, ab.cta.btn_packages);
});

console.log('\n=== 2. Checking Packages Pagination ===');
langs.forEach(l => {
  const pkg = JSON.parse(fs.readFileSync(`./src/locales/${l}/packages.json`, 'utf8'));
  console.log(`[${l}] Prev:`, pkg.pagination.prev, '| Next:', pkg.pagination.next);
});

console.log('\n=== 3. Checking Tour Details Visual Gallery UI ===');
langs.forEach(l => {
  const tour = JSON.parse(fs.readFileSync(`./src/locales/${l}/tours.json`, 'utf8'));
  console.log(`[${l}] Pill:`, tour.ui.gallery_pill, '| Title:', tour.ui.gallery_title, '| Zoom:', tour.ui.gallery_zoom);
});

console.log('\n=== 4. Checking Privacy Policy Articles in Locales ===');
langs.forEach(l => {
  const leg = JSON.parse(fs.readFileSync(`./src/locales/${l}/legal.json`, 'utf8'));
  console.log(`[${l}] Privacy Articles Count:`, leg.privacy?.articles?.length, '| First:', leg.privacy?.articles?.[0]?.title);
});

console.log('\n=== 5. Checking Prerendered Privacy Policy HTML files ===');
langs.forEach(l => {
  const htmlPath = l === 'es' ? 'dist/privacy-policy/index.html' : `dist/${l}/privacy-policy/index.html`;
  const html = fs.readFileSync(htmlPath, 'utf8');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  console.log(`[${l}] HTML Title:`, title, '| Size:', html.length, 'bytes');
});
