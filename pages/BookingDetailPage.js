import { expect } from '@playwright/test';

export class BookingDetailPage {
  constructor(page) {
    this.page = page;
    this.cancelBtn = page.getByRole('button', { name: 'Cancel Booking' });
    this.confirmBtn = page.getByRole('button', { name: 'Yes, cancel it' });
    this.toast = page.getByText('Booking cancelled successfully');
  }
  async goto(id) { await this.page.goto(`/bookings/${id}`); }
  async cancel() {
    await this.cancelBtn.click();
    await this.confirmBtn.click();
  }
  async expectCancelToast() { await expect(this.toast).toBeVisible(); }
}
