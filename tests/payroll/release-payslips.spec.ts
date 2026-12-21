import fs from 'fs';
import path from 'path';
import { test, expect } from '@fixtures/test';
import { DOWNLOADS_DIR, RELEASE_RUN_ID } from '@data/payroll/payroll';

export function releasePayslipsTests() {
  test(`TC_025 Release payslips for ${RELEASE_RUN_ID}`, async ({
    payrollRunsPage,
    payrollRunDetailsPage: run,
    employeesPage,
    employeeDetailsPage,
  }) => {
    test.setTimeout(180_000);
    await run.skipTourWhenShown();

    // 1. Open the run
    await payrollRunsPage.open();
    await payrollRunsPage.openRun(RELEASE_RUN_ID);
    const payPeriod = await run.payPeriod(); // e.g. "January 2027"

    // 2. Note each employee in the run (name + net pay)
    const employees = await run.readEmployees();

    // 3. Release every payslip
    await run.releaseAllPayslips();

    // 4. Download each employee's payslip PDF from the run page
    for (const emp of employees) {
      const filePath = path.join(DOWNLOADS_DIR, RELEASE_RUN_ID, `${emp.name} - ${payPeriod}.pdf`);
      const download = await run.downloadPayslip(emp.name, filePath);

      expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
      expect(fs.statSync(filePath).size).toBeGreaterThan(0);
      console.log(`${emp.name}: payslip downloaded -> ${filePath}`);
    }

    // 5. Check each employee's Payslips tab
    for (const emp of employees) {
      await employeesPage.searchAndOpen(emp.name);
      await employeeDetailsPage.expectOpened(emp.name);
      await employeeDetailsPage.openTab('Payslips');

      await expect(employeeDetailsPage.payslipRow(payPeriod, emp.netPay).first()).toBeVisible();
      console.log(`${emp.name}: ${payPeriod} payslip found, net pay ${emp.netPay}`);
    }
  });
}
