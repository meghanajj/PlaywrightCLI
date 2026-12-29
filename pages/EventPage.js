export class EventPage {
  constructor(page) {
    this.page = page;
    this.name = page.locator('#customerName');
    this.email = page.locator('#customer-email');
    this.phone = page.locator('#phone');
    this.confirm = page.locator('#confirm-booking');
  }
  async goto(eventId) { await this.page.goto(`/events/${eventId}`); }
  async book({ name, email, phone }) {
    await this.name.fill(name);
    await this.email.fill(email);
    await this.phone.fill(phone);
    await this.confirm.click();
  }
}
