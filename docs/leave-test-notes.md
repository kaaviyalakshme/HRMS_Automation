The project has changed since I last looked: the setup file is gone and the pages have new code. I'll read the current versions so I explain what's actually there.

The leave test in HRMS Auto is spread over 7 files plus a few config lines. Some of it has been changed since I set it up (you or someone else), so this describes how it works now. The main changes: Priya is the manager, the leave type is **Sick Leave**, each user logs in through the login form, and the date is chosen automatically.

## Part 1: The files and what each one does

| File | Job |
|---|---|
| `.env.qa` | Holds the shared password (`LEAVE_USERS_PASSWORD`) so it isn't written in the code. |
| `test-data\users.ts` | The three people: Kishore, Priya and Kiyara, with their emails. It also has Kishore's name as approvers see it in the dropdown (`Kishore K`). |
| `src\utils\auth.ts` | `login()`: opens `/login`, types the email and password, clicks **Sign In**. This is your project's existing login function. |
| `src\fixtures\test.ts` | `loginAs('name')`: opens a **new, separate browser window** for one person and logs them in. |
| `src\pages\MyLeavesPage.ts` | Everything Kishore does on **My Leaves**: open the page, find dates he already has leave on, fill in and submit the form, find his leave in the table. |
| `src\pages\LeaveRequestsPage.ts` | Everything an approver does on **Leave Requests**: open the page, filter to Kishore's pending requests, click Approve. |
| `src\utils\helpers.ts` | `uniqueSuffix()` makes the unique reason text. `weekdayBeforeYearEnd()` picks the date. |
| `tests\leaveApproval.spec.ts` | **The test itself.** It uses all of the above in order. |
| `playwright.config.ts` | Runs this test in its own `leave` project, without the admin login your other tests use. |
| `package.json` | The commands `test:leave`, `test:leave:headed` and `test:leave:slow`. |

## Part 2: What happens when you run `npm run test:leave:headed`

**Step 0: Getting ready**
1. Playwright reads `playwright.config.ts`, which loads `.env.qa`. That gives it the website address and the password.
2. It finds `leaveApproval.spec.ts` in the `leave` project. That project doesn't depend on `setup`, so the admin login is skipped.
3. It gives the test 4 minutes (10 minutes with `test:leave:slow`).
4. It prepares the leave details:
   - Type: **Sick Leave**
   - Reason: something like `Auto leave 89042564`. This text is unique to this run, so approvers can find exactly this request and not an older one.
   - Date: left empty for now and filled in during Step 1.

**Step 1: Kishore logs in and applies**
1. `loginAs('kishore')` opens a **new browser window** that starts logged out, so it doesn't share cookies with anyone. It types Kishore's email and password, clicks Sign In, and waits for **Dashboard** in the header. If the welcome tour pops up at any time, it clicks **Skip Tour** automatically.
2. `openAndGetBookedDates()` opens **My Leaves** and listens to the data the page loads. It then asks the server for *all* of Kishore's leave requests, not just the first 10 on screen, and lists every date he already has leave on. Rejected and cancelled leave doesn't count.
3. `weekdayBeforeYearEnd()` picks a random **weekday from today to 31 December** that isn't on that list. This avoids two errors you hit before: the date being in the next leave year (balance 0), and overlapping an existing leave.
4. The chosen date is added to the test report as a note ("leave date"), so you can see which day was used.
5. `applyLeave()` clicks **Apply Leave**, picks **Sick Leave**, fills in From date, To date and Reason, and clicks **Submit Request**.
   - It waits for the **server's answer**, not just the click. If the HRMS refuses the request, the test stops with the HRMS's own message, for example "Insufficient balance…".
   - It then checks that the form closed.
6. **Check:** Kishore's row in the table must show **"Pending Step 1/2"**.

**Step 2: Priya (manager) logs in and approves**
1. `loginAs('priya')` opens a **second, separate window** and logs Priya in. Kishore's window stays open in the background, and no one logs out.
2. It opens **Leave Requests** (`/leaves/requests`).
3. `showPendingFor('Kishore K')` clicks the **Pending** tab, then picks Kishore in the **All Employees** dropdown. A partial name is enough. If Kishore isn't in the list, it stops with a clear message, which means Priya isn't his approver in the HRMS.
4. `approve(reason)` finds the row with the unique reason and clicks **Approve request**. If a confirmation box appears, it clicks Approve/Confirm/Yes, waiting up to 3 seconds for one.
5. **Check:** the row must now show **"Step 2/2"**, meaning it has moved on to HR.

**Step 3: Kiyara (HR) logs in and approves**
1. `loginAs('kiyara')` opens a **third window**.
2. It does the same as Priya: Leave Requests → Pending → Kishore K → Approve on the row with the unique reason.

**Step 4: Kishore checks the result**
1. It goes back to **Kishore's window**, which is still logged in, and reloads My Leaves.
2. **Check:** his leave must show **"Approved"**.

**Step 5: Cleanup**
The fixture closes all three windows. If any check fails, Playwright saves a screenshot, a video and a trace in `test-results\`, and the HTML report shows which step failed.

## Where it stands now

Steps 1 to 5 only pass once the HRMS sends Sick Leave through **two** approval steps. Your last run reached the first check in Step 1, and the HRMS showed **"Step 1/1 · Awaiting Mgr"** instead of "Step 1/2". That run used Leave Check, and the test now applies Sick Leave, so check its workflow too. Either set that leave type to Manager → HR in the HRMS, or tell me one step is correct and I'll change the test to manager-only.