// Klickt die gebaute Seite in Handy- und Desktopgröße durch. Vorher: npm run build
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { preview } from 'vite';
import { mkdirSync, readFileSync } from 'node:fs';

const breeds = JSON.parse(readFileSync(new URL('../src/data/breeds.json', import.meta.url)));
const server = await preview({ preview: { port: 4173, strictPort: true } });
const basis = 'http://localhost:4173/';
const fehler = [];
const pruefe = (bedingung, text) => bedingung || fehler.push(text);
mkdirSync('screenshots', { recursive: true });

const seiten = ['', 'rassen', 'geschichte', 'test-typ', 'test-passend', 'vergleich?r1=beagle&r2=mops&r3=collie', 'favoriten', 'futter', 'erster-hund', 'tierschutz', 'erste-hilfe', 'hundealter', 'kosten', 'namen', 'kinder', 'suche?q=hund', 'quiz', 'quellen', 'gibt-es-nicht', ...breeds.map((b) => `rassen/${b.id}`)];
const browser = await chromium.launch();

for (const [geraet, viewport] of [['handy', { width: 360, height: 800 }], ['desktop', { width: 1280, height: 900 }]]) {
  for (const colorScheme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport, colorScheme, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const wo = () => `[${geraet}/${colorScheme}] ${page.url().split('#')[1]}`;
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && fehler.push(`${wo()} Konsole: ${m.text()}`));
    page.on('pageerror', (e) => fehler.push(`${wo()} Fehler: ${e.message}`));
    page.on('response', (r) => r.status() >= 400 && fehler.push(`${wo()} HTTP ${r.status()} ${r.url()}`));
    const geh = async (pfad) => {
      await page.goto(`${basis}#/${pfad}`);
      await page.locator('h1').waitFor();
    };

    for (const pfad of seiten) {
      await geh(pfad);
      // Lazy-Bilder laden, damit kaputte auffallen.
      const kaputt = await page.evaluate(async () => {
        const bilder = [...document.images];
        bilder.forEach((i) => (i.loading = 'eager'));
        await Promise.all(bilder.map((i) => i.decode().catch(() => {})));
        return bilder.filter((i) => !i.naturalWidth).map((i) => i.src);
      });
      pruefe(!kaputt.length, `${wo()} kaputte Bilder: ${kaputt}`);
      const breit = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      pruefe(breit <= 0, `${wo()} ${breit}px zu breit`);
      for (const href of await page.locator('a[href^="#/"]').evaluateAll((a) => a.map((x) => x.getAttribute('href').slice(2).split('?')[0]))) {
        pruefe(seiten.some((s) => s.split('?')[0] === href), `${wo()} toter interner Link: ${href}`);
      }
      const axe = await new AxeBuilder({ page }).analyze();
      for (const v of axe.violations) fehler.push(`${wo()} a11y ${v.id}: ${v.nodes[0].target} (${v.nodes.length}x)`);
      const name = pfad.split('?')[0].replaceAll('/', '_') || 'start';
      if (!pfad.startsWith('rassen/') || pfad === 'rassen/beagle') await page.screenshot({ path: `screenshots/${geraet}-${colorScheme}-${name}.png`, fullPage: true });
    }

    // Typtest komplett, mit „Zurück“
    await geh('test-typ');
    await page.locator('.antworten button').first().click();
    await page.getByRole('button', { name: 'Zurück' }).click();
    pruefe(await page.getByText('Frage 1 von 10').isVisible(), `${wo()} Zurück geht nicht`);
    for (let i = 0; i < 10; i++) await page.locator('.antworten button').nth(1).click();
    await page.getByRole('heading', { name: /Du bist:/ }).waitFor({ timeout: 3000 }).catch(() => fehler.push(`${wo()} Typtest ohne Ergebnis`));
    pruefe(page.url().includes('ergebnis='), `${wo()} Ergebnis nicht in der Adresse`);
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }));
    await page.getByRole('button', { name: 'Ergebnis teilen' }).click();
    await page.getByText('Link kopiert.').waitFor({ timeout: 3000 }).catch(() => fehler.push(`${wo()} Teilen ohne Rückmeldung`));
    await page.screenshot({ path: `screenshots/${geraet}-${colorScheme}-typ-ergebnis.png`, fullPage: true });

    // Passtest komplett
    await geh('test-passend');
    for (const gruppe of await page.locator('fieldset').all()) await gruppe.locator('input').nth(1).check();
    await page.getByRole('button', { name: 'Passende Rassen zeigen' }).click();
    pruefe((await page.locator('.treffer > li').count()) === 3, `${wo()} Passtest ohne Top 3`);
    pruefe(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${wo()} Passtest-Ergebnis zu breit`);
    for (const v of (await new AxeBuilder({ page }).analyze()).violations) fehler.push(`${wo()} a11y ${v.id}: ${v.nodes[0].target}`);
    await page.screenshot({ path: `screenshots/${geraet}-${colorScheme}-pass-ergebnis.png`, fullPage: true });

    // Quiz komplett
    await geh('quiz');
    for (let i = 0; i < 10; i++) {
      await page.locator('.antworten button').first().click();
      if (i === 0) for (const v of (await new AxeBuilder({ page }).analyze()).violations) fehler.push(`${wo()} a11y ${v.id}: ${v.nodes[0].target}`);
      await page.getByRole('button', { name: /^(Weiter|Ergebnis)$/ }).click();
    }
    pruefe(await page.getByText(/von 10 Punkten/).isVisible(), `${wo()} Quiz ohne Ergebnis`);

    // Suche, Filter, Favoriten, Menü, Farbmodus
    await geh('rassen');
    await page.getByRole('searchbox').fill('deutscher schaefer');
    pruefe((await page.locator('.karte').count()) === 1, `${wo()} Suche falsch`);
    await page.getByRole('button', { name: /als Favorit/ }).click();
    await geh('favoriten');
    await page.reload();
    pruefe((await page.locator('.karte').count()) === 1, `${wo()} Favorit nicht gespeichert`);
    if (geraet === 'handy') {
      await page.getByRole('button', { name: 'Menü' }).click();
      await page.locator('summary', { hasText: 'Mitmachen' }).click();
      await page.getByRole('link', { name: 'Quiz' }).click();
      await page.getByRole('link', { name: 'Quiz' }).waitFor({ state: 'hidden', timeout: 3000 }).catch(() => fehler.push(`${wo()} Menü bleibt offen`));
    }
    // Neue Werkzeuge
    await geh('hundealter');
    await page.getByRole('spinbutton').fill('4');
    pruefe(await page.getByText('etwa 53 Menschenjahren').isVisible(), `${wo()} Hundealter falsch`);
    await geh('kosten');
    pruefe(await page.getByText(/17\.330/).isVisible(), `${wo()} Kosten falsch`);
    await geh('namen');
    await page.getByRole('button', { name: 'Namen vorschlagen' }).click();
    const name = page.locator('.chips button').first();
    const text = (await name.innerText()).slice(2);
    await name.click();
    await page.reload();
    await page.getByRole('button', { name: `♥ ${text}` }).waitFor({ timeout: 3000 }).catch(() => fehler.push(`${wo()} Namensfavorit fehlt`));
    await geh('kinder');
    // Memory vollständig lösen: erst alle Karten ansehen, dann Paare anklicken.
    const karten = page.locator('.memory button');
    const bilder = [];
    for (let i = 0; i < (await karten.count()); i += 2) {
      for (const k of [i, i + 1]) {
        await karten.nth(k).click();
        bilder[k] = await karten.nth(k).getAttribute('aria-label').then((l) => l.split(': ')[1]);
      }
      await page.waitForTimeout(1300);
    }
    for (const rasse of new Set(bilder)) {
      for (const [k, r] of bilder.entries()) if (r === rasse && (await karten.nth(k).getAttribute('aria-label')).includes('verdeckt')) await karten.nth(k).click();
    }
    await page.getByText(/Geschafft in/).waitFor({ timeout: 3000 }).catch(() => fehler.push(`${wo()} Memory nicht lösbar`));
    await geh('suche');
    await page.getByRole('searchbox').fill('hitzschlag');
    await page.locator('.suchtreffer a', { hasText: 'Erste Hilfe' }).click();
    await page.getByRole('heading', { level: 1, name: 'Erste Hilfe' }).waitFor({ timeout: 3000 }).catch(() => fehler.push(`${wo()} Suchtreffer führt nicht zum Ziel`));
    if (geraet === 'desktop') {
      await page.locator('summary', { hasText: 'Ratgeber' }).click();
      await page.keyboard.press('Escape');
      pruefe((await page.locator('nav details[open]').count()) === 0, `${wo()} Menü schließt nicht mit Escape`);
    }

    const vorher = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.getByRole('button', { name: /Hell|Dunkel/ }).click();
    pruefe(vorher !== (await page.evaluate(() => document.documentElement.dataset.theme)), `${wo()} Farbmodus wechselt nicht`);
    await context.close();
  }
}

// Offline: nach dem ersten Besuch muss alles ohne Netz funktionieren.
{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(basis);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) await new Promise((r) => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }));
  });
  await context.setOffline(true);
  await page.reload();
  for (const pfad of ['', 'rassen/beagle', 'erste-hilfe']) {
    await page.goto(`${basis}#/${pfad}`);
    await page.locator('h1').waitFor({ timeout: 5000 }).catch(() => fehler.push(`offline: ${pfad} lädt nicht`));
  }
  await page.goto(`${basis}#/rassen/beagle`);
  pruefe(await page.locator('figure img').evaluate((i) => i.decode().then(() => i.naturalWidth > 0, () => false)), 'offline: Foto fehlt');
  const manifest = await (await context.newCDPSession(page)).send('Page.getAppManifest');
  pruefe(!manifest.errors.length, `Manifest: ${manifest.errors.map((e) => e.message)}`);
  await context.close();
}

await browser.close();
await server.close();
console.log(fehler.length ? fehler.join('\n') : `OK: ${seiten.length} Seiten in 4 Varianten ohne Beanstandung`);
process.exit(fehler.length ? 1 : 0);
