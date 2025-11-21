import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

function violationFingerprints(accessibilityScanResults) {
  const violationFingerprints = accessibilityScanResults.violations.map(violation => ({
    rule: violation.id,
    // These are CSS selectors which uniquely identify each element with
    // a violation of the rule in question.
    targets: violation.nodes.map(node => node.target),
  }));

  return JSON.stringify(violationFingerprints, null, 2);
}


  test('should have no accessibility violations', async ({ page }) => {
    await page.goto('https://reqres.in/'); // Replace with the actual URL of the page to test

    const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

    expect(violationFingerprints(accessibilityScanResults)).toMatchSnapshot();
  });


  
  // test('show results', async ({ page }) => {
  //   await page.goto('https://reqres.in/'); // Replace with the actual URL of the page to test

  //   const accessibilityScanResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  //   await testInfo.attach('accessibility-scan-results', {
  //   body: JSON.stringify(accessibilityScanResults, null, 2),
  //   contentType: 'application/json'
  // });

  // expect(accessibilityScanResults.violations).toEqual([]);
    
  // });
