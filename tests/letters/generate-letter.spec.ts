import { test, expect } from '@fixtures/test';
import { openDashboard } from '@pages/dashboard/DashboardPage';
import { openGenerateLetterPage, generateLetterPdf } from '@pages/letters/GenerateLetterPage';
import { openLetterHistoryPage, letterRow } from '@pages/letters/LetterHistoryPage';
import { letterToGenerate } from '@data/letters/letters';

export function generateLetterTests() {
  // Uses the offer letter template created in TC_016.
  test('TC_017 Generate offer letter and check it in history', async ({ page }) => {
    await openDashboard(page);
    await openGenerateLetterPage(page);
    await generateLetterPdf(page, letterToGenerate);

    // The generated letter is shown in Letters → History, for that employee
    await openLetterHistoryPage(page);
    const row = letterRow(page, letterToGenerate.template).first();
    await expect(row).toBeVisible();
    await expect(row).toContainText(letterToGenerate.employee);
  });
}
