import { test, expect } from '@playwright/test';

const filmSrc = '/media/zephyr-senior-season-football-1.mp4';

test('Highlights features only Football 1 with manual playback and a portrait player', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/highlights/');
  await expect(page.locator('#route-nav [aria-current="page"]')).toHaveAttribute('href', '/highlights/');
  const main = page.locator('main');
  const film = main.locator('video');
  await expect(film).toHaveCount(1);
  await expect(main.locator('iframe')).toHaveCount(0);
  await expect(film.locator('source')).toHaveAttribute('src', filmSrc);
  await expect(film).toHaveAccessibleName('The Senior Season — Final Football 1 Edition');
  await expect(film).toHaveJSProperty('controls', true);
  await expect(film).toHaveJSProperty('playsInline', true);
  await expect(film).toHaveJSProperty('autoplay', false);

  for (const viewport of [{ width: 1440, height: 900 }, { width: 768, height: 900 }, { width: 390, height: 844 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(viewport);
    await expect.poll(() => film.evaluate(async (video) => {
      const visibleHeaderBottom = () => {
        const header = document.querySelector<HTMLElement>('.site-header');
        if (!header) return 0;
        const rect = header.getBoundingClientRect(), style = getComputedStyle(header);
        return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0 && rect.bottom > 0 && rect.top < innerHeight ? rect.bottom : 0;
      };
      const before = video.getBoundingClientRect();
      const targetTop = visibleHeaderBottom() + 8;
      if (before.top < targetTop || before.bottom > innerHeight) scrollBy({ top: before.top - targetTop, behavior: 'instant' });
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      const box = video.getBoundingClientRect();
      const insetX = Math.min(4, box.width * .01), insetY = Math.min(4, box.height * .01);
      const points = [[box.left+insetX,box.top+insetY],[box.right-insetX,box.top+insetY],[box.left+insetX,box.bottom-insetY],[box.right-insetX,box.bottom-insetY]];
      return {
        withinViewport: box.top >= Math.max(7, visibleHeaderBottom()) && box.bottom <= innerHeight + 1,
        ratioCorrect: Math.abs(box.width / box.height - 9 / 16) < .02,
        noOverflow: document.documentElement.scrollWidth <= innerWidth,
        corners: points.map(([x,y]) => document.elementFromPoint(x,y) === video),
      };
    })).toEqual({ withinViewport: true, ratioCorrect: true, noOverflow: true, corners: [true,true,true,true] });
  }
});

test('Highlights is reachable from desktop and mobile navigation', async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.locator('#film-room').scrollIntoViewIfNeeded();
    const nav = page.locator('#site-nav');
    if (width < 900) await page.getByRole('button', { name: 'MENU', exact: true }).click();
    const highlights = nav.getByRole('link', { name: /HIGHLIGHTS/ });
    await expect(highlights).toHaveAttribute('href', '/highlights/');
    await highlights.click();
    await expect(page).toHaveURL(/\/highlights\/$/);
    await expect(page.locator('#route-nav [aria-current="page"]')).toHaveAttribute('href', '/highlights/');
  }
});
