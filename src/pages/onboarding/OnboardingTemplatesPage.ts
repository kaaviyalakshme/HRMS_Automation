import { expect } from '@playwright/test';
import { BasePage } from '../BasePage';

export type TemplateTask = {
  title: string;
  role: 'HR' | 'Manager' | 'IT' | 'Buddy' | 'Employee';
  category: 'General' | 'IT' | 'HR' | 'Compliance' | 'Training';
  /** Days after joining the task is due, e.g. '1'. */
  dueDays: string;
};

export type TemplateData = {
  name: string;
  department: string;
  description: string;
  tasks: TemplateTask[];
};

/** People → Onboarding → Templates */
export class OnboardingTemplatesPage extends BasePage {
  readonly createDialog = this.page.getByRole('dialog', { name: 'Create Template' });
  readonly searchBox = this.page.getByPlaceholder('Search templates...');

  async openFromMenu() {
    await this.page.locator('a[href="/onboarding"]', { hasText: /^Onboarding$/ }).click();
    await this.page.locator('a[href="/onboarding/templates"]').click();
    await this.expectHeading('Onboarding Templates');
  }

  /** Create Template → name, department, description, tasks → Create Template. */
  async createTemplate(template: TemplateData) {
    await this.page.getByRole('button', { name: 'Create Template' }).click();
    await expect(this.createDialog).toBeVisible();

    await this.input('template-name-*').fill(template.name);
    await this.createDialog
      .locator('select')
      .filter({ hasText: 'All departments' })
      .selectOption({ label: template.department });
    await this.createDialog.locator('input[id="description"]').fill(template.description);

    // Each "Add Task" adds a row: title, Role, Category, Due (days).
    for (const [i, task] of template.tasks.entries()) {
      await this.createDialog.getByRole('button', { name: 'Add Task' }).click();
      await this.input(`task-${i + 1}-*`).fill(task.title);
      await this.createDialog
        .locator('select')
        .filter({ hasText: 'Buddy' })
        .nth(i)
        .selectOption({ label: task.role });
      await this.createDialog
        .locator('select')
        .filter({ hasText: 'Compliance' })
        .nth(i)
        .selectOption({ label: task.category });
      await this.createDialog.locator('input[type="number"]').nth(i).fill(task.dueDays);
    }

    // Listen for the server's answer, then click Create Template. If it refuses, stop and show why.
    const answerReceived = this.page.waitForResponse(
      (r) => r.url().includes('template') && r.request().method() === 'POST',
    );
    await this.createDialog.getByRole('button', { name: 'Create Template' }).click();
    const answer = await answerReceived;
    if (!answer.ok()) {
      throw new Error(`Template not created (${answer.status()}): ${await answer.text()}`);
    }
    await expect(this.createDialog).toBeHidden();
  }

  /** Searches the list and returns the template's row. */
  async findTemplate(name: string) {
    await this.searchBox.fill(name);
    return this.page.locator('tbody tr', { hasText: name });
  }
}
