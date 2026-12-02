import { test, expect } from '@playwright/test';

const footballPortraitSrc = '/media/zephyr-senior-season-football-1.mp4';
const footballDesktopSrc = '/media/zephyr-senior-season-football-1-desktop.mp4';
const videoPages = [
  {
    route: '/football-1/',
    src: footballPortraitSrc,
    title: 'The Senior Season — Final Football 1 Edition',
    tab: 'The High School Senior Season',
  },
  {
    route: '/highlights/',
    src: '/media/zephyr-qb-recruiting-reel.mp4',
    title: 'Zephyr Kreye — 2026 QB Recruiting Reel',
    tab: 'SITE-HOSTED REEL',
  },
] as const;

for (const { route, src, title, tab } of videoPages) {
  test(`${tab} has one player with the correct video and responsive framing`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route);
    await expect(page.getByRole('navigation', { name: 'Senior season videos' }).locator('[aria-current="page"]')).toHaveText(tab);
    const main = page.locator('main');
    const film = main.locator('video');
    const desktopPlaybackAtStart = route === '/football-1/' && await page.evaluate(() => matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)').matches);
    await expect(film).toHaveCount(1);
    await expect(main.locator('iframe')).toHaveCount(0);
    await expect.poll(() => film.evaluate((video) => (video as HTMLVideoElement).currentSrc)).toContain(desktopPlaybackAtStart ? footballDesktopSrc : src);
    await expect(film).toHaveAccessibleName(title);
    await expect(film).toHaveJSProperty('controls', true);
    await expect(film).toHaveJSProperty('playsInline', true);
    await expect(film).toHaveJSProperty('autoplay', false);
    await expect(film).toHaveCSS('object-fit', 'contain');

    for (const viewport of [{ width: 1440, height: 900 }, { width: 768, height: 900 }, { width: 390, height: 844 }, { width: 844, height: 390 }]) {
      await page.setViewportSize(viewport);
      const desktopPlayback = route === '/football-1/' && await page.evaluate(() => matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)').matches);
      const expectedRatio = route === '/football-1/' && !desktopPlayback ? 9 / 16 : 16 / 9;
      const expectedSrc = desktopPlayback ? footballDesktopSrc : src;
      await expect.poll(() => film.evaluate((video) => (video as HTMLVideoElement).currentSrc)).toContain(expectedSrc);
      await expect.poll(() => film.evaluate(async (video, ratio) => {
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
        const stage = video.parentElement!.getBoundingClientRect();
        const insetX = Math.min(4, box.width * .01), insetY = Math.min(4, box.height * .01);
        const points = [[box.left+insetX,box.top+insetY],[box.right-insetX,box.top+insetY],[box.left+insetX,box.bottom-insetY],[box.right-insetX,box.bottom-insetY]];
        return {
          withinViewport: box.top >= Math.max(7, visibleHeaderBottom()) && box.bottom <= innerHeight + 1,
          ratioCorrect: Math.abs(stage.width / stage.height - ratio) < .02
            && Math.abs(box.width / box.height - ratio) < .02,
          noOverflow: document.documentElement.scrollWidth <= innerWidth,
          corners: points.map(([x,y]) => document.elementFromPoint(x,y) === video),
        };
      }, expectedRatio))
        .toEqual({ withinViewport: true, ratioCorrect: true, noOverflow: true, corners: [true,true,true,true] });
    }
  });
}

test('Football 1 desktop opens with the entire stage and video controls in view', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'This checks the fine-pointer desktop layout.');
  for (const viewport of [{ width: 1280, height: 720 }, { width: 1440, height: 900 }, { width: 2400, height: 1068 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/football-1/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('THE SENIOR SEASON');
    const stage = page.locator('[data-video-stage]');
    await expect.poll(() => stage.evaluate((element) => {
      const box = element.getBoundingClientRect();
      const frame = element.querySelector('video')!.getBoundingClientRect();
      const header = document.querySelector('.site-header')!.getBoundingClientRect();
      return {
        visibleWithoutScrolling: scrollY === 0 && box.top >= header.bottom && box.bottom <= innerHeight,
        wideStage: Math.abs(box.width / box.height - 16 / 9) < .01,
        centeredFrame: Math.abs((frame.left + frame.right - box.left - box.right) / 2) < 1,
        fullHeight: Math.abs(frame.height - box.height) < 1,
        fullWidth: Math.abs(frame.width - box.width) < 1,
      };
    })).toEqual({ visibleWithoutScrolling: true, wideStage: true, centeredFrame: true, fullHeight: true, fullWidth: true });
  }
});

test('rotating a touch phone keeps Football 1 on the vertical source', async ({ browser }) => {
  const context = await browser.newContext({ isMobile: true, hasTouch: true, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('/football-1/');
  const film = page.locator('main video');
  await expect.poll(() => film.evaluate((video) => (video as HTMLVideoElement).currentSrc)).toContain(footballPortraitSrc);
  await page.setViewportSize({ width: 932, height: 430 });
  await expect.poll(() => film.evaluate((video) => (video as HTMLVideoElement).currentSrc)).toContain(footballPortraitSrc);
  await expect.poll(() => film.evaluate((video) => {
    const stage = video.parentElement!.getBoundingClientRect();
    return Math.abs(stage.width / stage.height - 9 / 16) < .02;
  })).toBe(true);
  await context.close();
});

test('the old Film route is gone and the documentary links to the embedded recruiting film', async ({ page }) => {
  expect((await page.goto('/film/'))?.status()).toBe(404);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Watch Zephyr in action' });
  await expect(page.locator('a[href="/film/"]')).toHaveCount(0);
  await links.getByRole('link', { name: /The High School Senior Season/ }).click();
  await expect(page).toHaveURL(/\/football-1\/$/);
  const tabs = page.getByRole('navigation', { name: 'Senior season videos' });
  await tabs.getByRole('link', { name: 'RECRUITING FILM' }).click();
  await expect(page).toHaveURL(/\/recruiting\/#film$/);
  await expect(page.locator('#film video')).toBeVisible();
});

test('desktop and mobile navigation group highlights under Recruiting and omit Playoffs', async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.locator('#film-room').scrollIntoViewIfNeeded();
    const nav = page.locator('#site-nav');
    if (width < 900) await page.getByRole('button', { name: 'MENU', exact: true }).click();
    await expect(nav.locator('a[href="/highlights/"], a[href="/playoffs/"]')).toHaveCount(0);
    const film = nav.getByRole('link', { name: 'SENIOR SEASON FILM', exact: true });
    await expect(film).toHaveAttribute('href', '/football-1/');
    await film.click();
    await expect(page).toHaveURL(/\/football-1\/$/);
    await expect(page.locator('#route-nav [aria-current="page"]')).toHaveAttribute('href', '/football-1/');
    await page.goto('/');
    await page.locator('#film-room').scrollIntoViewIfNeeded();
    if (width < 900) await page.getByRole('button', { name: 'MENU', exact: true }).click();
    await nav.getByRole('link', { name: 'RECRUITING', exact: true }).click();
    await expect(page).toHaveURL(/\/recruiting\/$/);
    await expect(page.locator('#route-nav [aria-current="page"]')).toHaveAttribute('href', '/recruiting/');
    await expect(page.locator('#film video')).toHaveCount(1);
  }
});
