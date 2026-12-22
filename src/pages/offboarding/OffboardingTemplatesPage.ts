import { Page, expect } from '@playwright/test';
import { expectHeading, input } from '../common';

export type ExitTask = {
  title: string;
  role: 'HR' | 'Manager' | 'IT' | 'Finance' | 'Employee';
  category: 'General' | 'IT' | 'HR' | 'Finance' | 'Knowledge Transfer';
  /** Days the task is due, e.g. '2'. */
  dueDays: string;
};

export type OffboardingTemplateData = {
  name: string;
  department: string;
  description: string;
  tasks: ExitTask[];
};

// People → Offboarding → Templates

export async function openOffboardingTemplatesPage(page: Page) {
  await page.locator('a[href="/offboarding"]', { hasText: /^Offboarding$/ }).click();
  await page.locator('a[href="/offboarding/templates"]').click();
  await expectHeading(page, 'Offboarding Templates');
}

/** Create Template → name, department, description, tasks → Create Template. */
export async function createOffboardingTemplate(page: Page, template: OffboardingTemplateData) {
  const dialog = page.getByRole('dialog', { name: 'Create Offboarding Template' });
  await page.getByRole('button', { name: 'Create Template' }).click();
  await expect(dialog).toBeVisible();

  await input(page, 'template-name-*').fill(template.name);
  await dialog
    .locator('select')
    .filter({ hasText: 'All departments' })
    .selectOption({ label: template.department });
  await dialog.locator('input[id="description"]').fill(template.description);

  // Each "Add Task" adds a row: title, Role, Category, Due (days).
  for (let i = 0; i < template.tasks.length; i++) {
    const task = template.tasks[i];
    await dialog.getByRole('button', { name: 'Add Task' }).click();
    await input(page, 'task-' + (i + 1) + '-*').fill(task.title);
    await dialog
      .locator('select')
      .filter({ hasText: 'Manager' })
      .nth(i)
      .selectOption({ label: task.role });
    await dialog
      .locator('select')
      .filter({ hasText: 'Knowledge Transfer' })
      .nth(i)
      .selectOption({ label: task.category });
    await dialog.locator('input[type="number"]').nth(i).fill(task.dueDays);
  }

  await dialog.getByRole('button', { name: 'Create Template' }).click();
  await expect(dialog).toBeHidden();
}

/** Searches the list and returns the template's row. */
export async function findOffboardingTemplate(page: Page, name: string) {
  await page.getByPlaceholder('Search templates...').fill(name);
  return page.locator('tbody tr', { hasText: name });
}
