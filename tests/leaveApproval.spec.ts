import { test, expect } from '@fixtures/test';
import { MyLeavesPage } from '@pages/MyLeavesPage';
import { LeaveRequestsPage } from '@pages/LeaveRequestsPage';
import { USERS } from '@data/users';
import { uniqueSuffix, weekdayBeforeYearEnd } from '@utils/helpers';

// Leave approval: Kishore applies → Priya (manager) approves → Kiyara (HR) approves.
// Each person logs in, does their part, and their window is closed before the next person logs in.
// Before running, check in the HRMS:
//   - Kishore's reporting manager is Priya
//   - Kiyara can approve leave as HR
//   - Kishore has Sick Leave balance, and Sick Leave needs 2 approvals (manager, then HR)
test('Kishore applies → Priya (manager) approves → Kiyara (HR) approves', async ({ loginAs }) => {
  test.setTimeout(4 * 60 * 1000); // 4 minutes
  if (process.env.SLOWMO) {
    test.setTimeout(10 * 60 * 1000); // 10 minutes when running in slow motion
  }

  // A unique reason, so the approvers find exactly this leave.
  const reason = 'Auto leave ' + uniqueSuffix();

  await test.step('Kishore logs in, applies for leave, and quits', async () => {
    const window = await loginAs('kishore');
    const kishore = new MyLeavesPage(window);

    // Pick a weekday before 31 December that Kishore has no leave on yet.
    const bookedDays = await kishore.openAndGetBookedDates();
    const leaveDate = weekdayBeforeYearEnd(bookedDays);

    await kishore.applyLeave({ leaveType: 'Sick Leave', fromDate: leaveDate, toDate: leaveDate, reason: reason });
    await expect(kishore.row(reason)).toContainText('Step 1/2');

    await window.close(); // Kishore quits
  });

  await test.step('Priya logs in, approves (step 1 – manager), and quits', async () => {
    const window = await loginAs('priya');
    const priya = new LeaveRequestsPage(window);

    await priya.open();
    await priya.showPendingFor(USERS.kishore.name);
    await priya.approve(reason);
    await expect(priya.row(reason)).toContainText('Step 2/2');

    await window.close(); // Priya quits
  });

  await test.step('Kiyara logs in, approves (step 2 – HR), and quits', async () => {
    const window = await loginAs('kiyara');
    const kiyara = new LeaveRequestsPage(window);

    await kiyara.open();
    await kiyara.showPendingFor(USERS.kishore.name);
    await kiyara.approve(reason);

    await window.close(); // Kiyara quits
  });

  await test.step('Kishore logs in again and sees the leave as Approved', async () => {
    const window = await loginAs('kishore');
    const kishore = new MyLeavesPage(window);

    await kishore.open();
    await expect(kishore.row(reason)).toContainText('Approved');

    await window.close(); // Kishore quits
  });
});
