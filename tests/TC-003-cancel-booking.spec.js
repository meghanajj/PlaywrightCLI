import { test, expect } from '@playwright/test';
import { POManager } from '../pages/POManager.js';

const USER = { email: 'meghanajadav4@gmail.com', password: 'Pass123$' };

test('TC-003: Cancel a single booking from the detail page', async ({ page }) => {
  const po = new POManager(page);
  const title = `TC003Event${Date.now()}`;

  // Preconditions: logged in; create event -> book it (works even if bookings are empty)
  await po.getLoginPage().goto();
  await po.getLoginPage().login(USER.email, USER.password);

  await po.getAdminEventsPage().goto();
  await po.getAdminEventsPage().createEvent({
    title, description: 'Auto-created for TC-003', category: 'Conference',
    city: 'Bengaluru', venue: 'Forum Mall', dateTime: '2027-03-15T10:00', price: 25, seats: 100,
  });

  await po.getEventsPage().goto();
  await po.getEventsPage().openEvent(title);
  await po.getEventPage().book({ name: 'Meghana', email: USER.email, phone: '9876543210' });

  await po.getBookingsPage().goto();
  const id = await po.getBookingsPage().bookingIdForEvent(title);

  // Steps
  await po.getBookingDetailPage().goto(id);
  await po.getBookingDetailPage().cancel();

  // Expected
  await po.getBookingDetailPage().expectCancelToast();
  await expect(page).toHaveURL(/\/bookings$/);
  await expect(po.getBookingsPage().bookingIds.filter({ hasText: id })).toHaveCount(0);
});
