import { test, expect } from '@fixtures/test';
import {
  openMyLeavesPage,
  cancelPendingLeaves,
  applyLeave,
  myLeaveRow,
} from '@pages/leave/MyLeavesPage';
import {
  openLeaveRequestsPage,
  showPendingFor,
  approveLeave,
  leaveRequestRow,
} from '@pages/leave/LeaveRequestsPage';
import { USERS } from '@data/leave/leave';
import { uniqueSuffix } from '@utils/helpers';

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
    const reason = LEAVE_REASON_PREFIX + ' ' + uniqueSuffix();
    const employeeName = USERS.employee.name;

    test('TC_022 Employee requests leave', async ({ loginAs }) => {
      const employeeWindow = await loginAs('employee');

      // Clean up: cancel "Auto leave" requests left pending by earlier runs, so they don't use up the balance.
      await openMyLeavesPage(employeeWindow);
      await cancelPendingLeaves(employeeWindow, LEAVE_REASON_PREFIX);

      // The leave date (YYYY-MM-DD). Must be a weekday, not a holiday, and not already on leave.
      const leaveDate = '2027-01-05';

      await applyLeave(employeeWindow, {
        leaveType: 'Casual Leave',
        fromDate: leaveDate,
        toDate: leaveDate,
        reason: reason,
      });
      await expect(myLeaveRow(employeeWindow, reason)).toContainText('Step 1/2');
    });

    test('TC_023 Manager approves the leave request', async ({ loginAs }) => {
      const managerWindow = await loginAs('manager');

      await openLeaveRequestsPage(managerWindow);
      await showPendingFor(managerWindow, employeeName);
      await approveLeave(managerWindow, reason);
      await expect(leaveRequestRow(managerWindow, reason)).toContainText('Step 2/2');
    });

    test('TC_024 HR approves the leave request', async ({ loginAs }) => {
      const hrWindow = await loginAs('hr');

      await openLeaveRequestsPage(hrWindow);
      await showPendingFor(hrWindow, employeeName);
      await approveLeave(hrWindow, reason);
    });

    test('TC_025 Employee sees the leave as Approved', async ({ loginAs }) => {
      const employeeWindow = await loginAs('employee');

      await openMyLeavesPage(employeeWindow);
      await expect(myLeaveRow(employeeWindow, reason)).toContainText('Approved');
    });
  });
}
