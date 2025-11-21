  import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('show results', async ({ page }) => {
    await page.goto('https://reqres.in/'); // Replace with the actual URL of the page to test

    const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    await testInfo.attach('accessibility-scan-results', {
    body: JSON.stringify(accessibilityScanResults, null, 2),
    contentType: 'application/json'
  });

  expect(accessibilityScanResults.violations).toEqual([]);
    
  });
