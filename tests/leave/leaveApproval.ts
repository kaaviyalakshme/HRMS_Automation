import { test, expect } from '@fixtures/test';
import { MyLeavesPage } from '@pages/leave/MyLeavesPage';
import { LeaveRequestsPage } from '@pages/leave/LeaveRequestsPage';
import { USERS } from '@data/users';
import { uniqueSuffix, weekdayBeforeYearEnd } from '@utils/helpers';

// Leave approval flow, one test per person:
//   Employee requests leave → Manager approves (step 1/2) → HR approves (step 2/2) → Employee sees "Approved".
// Each person logs in with their own ID in a fresh window, which closes when their test ends.
// The tests share the leave's reason and run in order; if one fails, the rest are skipped.
// Before running, check in the HRMS:
//   - The employee's reporting manager is the manager below
//   - The HR user can approve leave as HR
//   - The employee has Sick Leave balance, and Sick Leave needs 2 approvals (manager, then HR)
// Every leave this test creates starts with this text, so old ones can be found and cleaned up.
const LEAVE_REASON_PREFIX = 'Auto leave';

export function leaveApprovalTests() {
  test.describe('Leave approval flow', () => {
    test.describe.configure({
      mode: 'serial',
      timeout: process.env.SLOWMO ? 5 * 60_000 : 2 * 60_000,
    });

    // A unique reason, so the manager and HR find exactly this leave.
    const reason = `${LEAVE_REASON_PREFIX} ${uniqueSuffix()}`;
    const employeeName = USERS.employee.name;

    test('TC_009 Employee requests leave', async ({ loginAs }) => {
      const employee = new MyLeavesPage(await loginAs('employee'));

      // Clean up: cancel "Auto leave" requests left pending by earlier runs, so they don't use up the balance.
      await employee.open();
      const cleaned = await employee.cancelPendingLeaves(LEAVE_REASON_PREFIX);
      if (cleaned > 0) {
        test.info().annotations.push({
          type: 'cleanup',
          description: `Cancelled ${cleaned} old pending test leave(s)`,
        });
      }

      // Pick a weekday before 31 December that the employee has no leave on yet.
      const bookedDays = await employee.openAndGetBookedDates();
      const leaveDate = weekdayBeforeYearEnd(bookedDays);

      await employee.applyLeave({
        leaveType: 'Sick Leave',
        fromDate: leaveDate,
        toDate: leaveDate,
        reason,
      });
      await expect(employee.row(reason)).toContainText('Step 1/2');
    });

    test('TC_010 Manager approves the leave request', async ({ loginAs }) => {
      const manager = new LeaveRequestsPage(await loginAs('manager'));

      await manager.open();
      await manager.showPendingFor(employeeName);
      await manager.approve(reason);
      await expect(manager.row(reason)).toContainText('Step 2/2');
    });

    test('TC_011 HR approves the leave request', async ({ loginAs }) => {
      const hr = new LeaveRequestsPage(await loginAs('hr'));

      await hr.open();
      await hr.showPendingFor(employeeName);
      await hr.approve(reason);
    });

    test('TC_012 Employee sees the leave as Approved', async ({ loginAs }) => {
      const employee = new MyLeavesPage(await loginAs('employee'));

      await employee.open();
      await expect(employee.row(reason)).toContainText('Approved');
    });
  });
}
