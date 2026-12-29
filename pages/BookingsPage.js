export class BookingsPage {
  constructor(page) {
    this.page = page;
    this.bookingIds = page.getByTestId('booking-id');
  }
  async goto() { await this.page.goto('/bookings'); }
  async bookingIdForEvent(title) {
    const card = this.page.getByTestId('booking-card').filter({ hasText: title });
    await card.waitFor();
    return (await card.getByTestId('booking-id').innerText()).replace('#', '').trim();
  }
  async firstBookingId() {
    await this.bookingIds.first().waitFor();
    return (await this.bookingIds.first().innerText()).replace('#', '').trim();
  }
}
