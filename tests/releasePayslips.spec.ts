import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const RUN_ID = 'PR-2027-02-001'; // must be Finalized (run processPayrollRun.spec.ts first)

test(`Release payslips for ${RUN_ID}`, async ({ page }) => {
  test.setTimeout(180_000);

  // Close the welcome tour whenever it pops up
  await page.addLocatorHandler(page.getByRole('button', { name: 'Skip Tour' }), (btn) => btn.click());
  // 1. Open the run
  await page.goto('/payroll/runs');
  await page.getByText(RUN_ID, { exact: true }).first().click();
  const payPeriod = await page.getByText(/^[A-Z][a-z]+ \d{4}$/).first().innerText(); // e.g. "January 2027"

  // 2. Note each employee in the run (name + net pay)
  const rows = page.locator('tbody tr').filter({ hasText: /EMP-\d+/ });
  await expect(rows.first()).toBeVisible({ timeout: 30_000 });
  const employees = [];
  for (const row of await rows.all()) {
    const cells = await row.locator('td').allInnerTexts();
    employees.push({ name: cells[0].split('\n')[0], netPay: cells[4] });
  }

  // 3. Click every "Release" button
  const releaseButtons = page.getByRole('button', { name: 'Release', exact: true });
  while (await releaseButtons.count()) {
    await releaseButtons.first().click();
    await expect(page.getByText('Payslip released').first()).toBeVisible();
    await page.reload(); // refresh the table
    await expect(rows.first()).toBeVisible({ timeout: 30_000 });
  }

  // 4. Download each employee's payslip PDF from the run page
  for (const emp of employees) {
    const row = rows.filter({ hasText: emp.name }).first();
    const downloadPromise = page.waitForEvent('download'); // listen before clicking
    await row.getByTitle('Download PDF').click();
    const download = await downloadPromise;

    const filePath = path.join('downloads', RUN_ID, `${emp.name} - ${payPeriod}.pdf`);
    await download.saveAs(filePath);

    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
    expect(fs.statSync(filePath).size).toBeGreaterThan(0);
    console.log(`${emp.name}: payslip downloaded -> ${filePath}`);
  }

  // 5. Check each employee's Payslips tab
  for (const emp of employees) {
    // Search by name; the list sometimes loads empty, so reload until the employee shows up
    const empLink = page.getByText(emp.name, { exact: true }).first();
    await expect(async () => {
      await page.goto('/employees');
      await page.getByPlaceholder('Search by name, email, or code...').fill(emp.name);
      await expect(empLink).toBeVisible({ timeout: 10_000 });
    }).toPass({ timeout: 60_000 });
    await empLink.click();
    await expect(page.getByRole('heading', { level: 1, name: emp.name })).toBeVisible();
    await page.getByRole('button', { name: 'Payslips', exact: true }).click();

    const payslip = page.locator('main tbody tr', { hasText: payPeriod }).filter({ hasText: emp.netPay });
    await expect(payslip.first()).toBeVisible();
    console.log(`${emp.name}: ${payPeriod} payslip found, net pay ${emp.netPay}`);
  }
});
