import fs from 'fs';
import path from 'path';
import { test, expect } from '@fixtures/test';
import { skipTourWhenShown } from '@pages/common';
import { goToPayrollRuns, openPayrollRun } from '@pages/payroll/payrollRunsPage';
import {
  getPayPeriod,
  readRunEmployees,
  releaseAllPayslips,
  downloadPayslip,
} from '@pages/payroll/payrollRunDetailsPage';
import { searchAndOpenEmployee } from '@pages/employees/employee/employeesPage';
import {
  expectEmployeeOpened,
  openEmployeeTab,
  payslipRow,
} from '@pages/employees/employee/employeeDetailsPage';
import { DOWNLOADS_DIR, RELEASE_RUN_ID } from '@data/payroll/payroll';

export function releasePayslipsTests() {
  test('TC_032 Release payslips for ' + RELEASE_RUN_ID, async ({ page }) => {
    test.setTimeout(180_000);
    await skipTourWhenShown(page);

    // 1. Open the run
    await goToPayrollRuns(page);
    await openPayrollRun(page, RELEASE_RUN_ID);
    const payPeriod = await getPayPeriod(page); // e.g. "January 2027"

    // 2. Note each employee in the run (name + net pay)
    const employees = await readRunEmployees(page);

    // 3. Release every payslip
    await releaseAllPayslips(page);

    // 4. Download each employee's payslip PDF from the run page
    for (const employee of employees) {
      const filePath = path.join(
        DOWNLOADS_DIR,
        RELEASE_RUN_ID,
        employee.name + ' - ' + payPeriod + '.pdf',
      );
      const download = await downloadPayslip(page, employee.name, filePath);

      expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
      expect(fs.statSync(filePath).size).toBeGreaterThan(0);
      console.log(employee.name + ': payslip downloaded -> ' + filePath);
    }

    // 5. Check each employee's Payslips tab
    for (const employee of employees) {
      await searchAndOpenEmployee(page, employee.name);
      await expectEmployeeOpened(page, employee.name);
      await openEmployeeTab(page, 'Payslips');

      await expect(payslipRow(page, payPeriod, employee.netPay).first()).toBeVisible();
      console.log(employee.name + ': ' + payPeriod + ' payslip found, net pay ' + employee.netPay);
    }
  });
}
