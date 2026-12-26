import { test as base } from '@playwright/test';

// Opt-in observer: preserves the test assertions and records failures at any stage.
export const test = base.extend<{ imageDiagnostics: void }>({
  imageDiagnostics: [async ({ page, browser }, use, testInfo) => {
    if (!process.env.IMAGE_DIAGNOSTICS) {
      await use();
      return;
    }
    const responses: { url: string; status: number; contentType?: string }[] = [];
    const failures: { url: string; error: string | null }[] = [];
    page.on('response', response => {
      if (response.request().resourceType() === 'image') {
        responses.push({ url: response.url(), status: response.status(), contentType: response.headers()['content-type'] });
      }
    });
    page.on('requestfailed', request => {
      if (request.resourceType() === 'image') failures.push({ url: request.url(), error: request.failure()?.errorText ?? null });
    });
    await use();
    const images = await page.locator('img').evaluateAll(elements => (elements as HTMLImageElement[]).map(element => ({
      alt: element.alt, src: element.currentSrc || element.src,
      complete: element.complete, naturalWidth: element.naturalWidth, naturalHeight: element.naturalHeight,
      width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height,
      visibility: getComputedStyle(element).visibility, display: getComputedStyle(element).display,
    }))).catch(() => null);
    await testInfo.attach('image-diagnostics', {
      body: JSON.stringify({ browser: browser.version(), url: page.url(), status: testInfo.status,
        errors: testInfo.errors.map(error => error.message), images, responses, failures }, null, 2),
      contentType: 'application/json',
    });
    if (!page.isClosed()) await testInfo.attach('final-page', {
      body: await page.screenshot(), contentType: 'image/png',
    });
  }, { auto: true }],
});
