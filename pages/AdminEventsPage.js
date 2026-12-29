export class AdminEventsPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('event-title-input');
    this.description = page.locator('textarea');
    this.category = page.locator('#category');
    this.city = page.locator('#city');
    this.venue = page.locator('#venue');
    this.dateTime = page.locator('input[type=datetime-local]');
    this.price = page.locator('input[placeholder="0.00"]');
    this.seats = page.locator('input[placeholder="e.g. 500"]');
    this.addBtn = page.getByTestId('add-event-btn');
  }
  async goto() { await this.page.goto('/admin/events'); }
  async createEvent(e) {
    await this.title.fill(e.title);
    await this.description.fill(e.description);
    await this.category.selectOption(e.category);
    await this.city.fill(e.city);
    await this.venue.fill(e.venue);
    await this.dateTime.fill(e.dateTime);
    await this.price.fill(String(e.price));
    await this.seats.fill(String(e.seats));
    await this.addBtn.click();
    await this.page.getByText(e.title).first().waitFor();
  }
}
