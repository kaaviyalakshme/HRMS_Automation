import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export type ChecklistData = {
  /** Letters only — the app refuses numbers in the name. */
  candidateName: string;
  personalEmail: string;
  /** 10 digits starting with 6, 7, 8 or 9. */
  phone: string;
  /** YYYY-MM-DD */
  joiningDate: string;
  employmentType: 'Full Time' | 'Part Time' | 'Contract' | 'Internship';
  department: string;
  designation: string;
};

/** People → Onboarding → Dashboard (the list of onboarding checklists) */
export class OnboardingDashboardPage extends BasePage {
  readonly createDialog = this.page.getByRole('dialog', { name: 'Create Onboarding Checklist' });
  readonly searchBox = this.page.getByPlaceholder('Search by name or email...');

  async openFromMenu() {
    await this.page.locator('a[href="/onboarding"]', { hasText: /^Onboarding$/ }).click();
    await this.expectHeading('Onboarding');
  }

  /** A dropdown in the form, found by its first choice, e.g. "Select department". */
  private dropdown(firstChoice: string) {
    return this.createDialog
      .locator('select')
      .filter({ has: this.page.locator('option', { hasText: firstChoice }) });
  }

  /** Create Checklist → fill the form → Create Checklist. */
  async createChecklist(checklist: ChecklistData) {
    await this.page.getByRole('button', { name: 'Create Checklist' }).click();
    await expect(this.createDialog).toBeVisible();

    await this.input('candidate-name-*').fill(checklist.candidateName);
    await this.input('personal-email-*').fill(checklist.personalEmail);
    await this.input('phone').fill(checklist.phone);
    await this.input('joining-date-*').fill(checklist.joiningDate);
    await this.dropdown('Select type...').selectOption({ label: checklist.employmentType });
    await this.dropdown('Select department').selectOption({ label: checklist.department });
    await this.dropdown('Select designation').selectOption({ label: checklist.designation });

    // Listen for the server's answer, then click Create Checklist. If it refuses, stop and show why.
    const answerReceived = this.page.waitForResponse(
      (r) => r.url().includes('/onboarding') && r.request().method() === 'POST',
    );
    await this.createDialog.getByRole('button', { name: 'Create Checklist' }).click();
    const answer = await answerReceived;
    if (!answer.ok()) {
      throw new Error(`Checklist not created (${answer.status()}): ${await answer.text()}`);
    }
    await expect(this.createDialog).toBeHidden();
  }

  /** Searches the list and returns the candidate's row. */
  async findChecklist(searchText: string, candidateName: string) {
    await this.searchBox.fill(searchText);
    return this.page.locator('tbody tr', { hasText: candidateName });
  }
}
