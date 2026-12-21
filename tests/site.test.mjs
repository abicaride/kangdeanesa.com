import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(new URL('../dist/' + file, import.meta.url), 'utf8');

test('El dominio de Pages coincide con la URL canónica', () => {
  const domain = read('CNAME').trim();
  assert.equal(domain, 'kangdeanesa.com');
  assert.ok(read('index.html').includes('href="https://' + domain + '/"'));
});

test('La portada y la página de error tienen sus recursos', () => {
  assert.match(read('index.html'), /Kangdeanesa/);
  assert.match(read('index.html'), /Próximamente/);
  assert.match(read('flower.svg'), /<svg/);
  assert.match(read('404.html'), /noindex/);
});

test('El sitemap incluye la portada', () => {
  assert.match(read('robots.txt'), /sitemap-index\.xml/);
  assert.match(read('sitemap-index.xml'), /sitemap-0\.xml/);
  assert.ok(read('sitemap-0.xml').includes('<loc>https://kangdeanesa.com/</loc>'));
});
