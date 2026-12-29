export class EventsPage {
  constructor(page) {
    this.page = page;
    this.cards = page.getByTestId('event-card');
  }
  async goto() { await this.page.goto('/events'); }
  async openEvent(title) {
    await this.cards.filter({ hasText: title }).getByTestId('book-now-btn').click();
  }
}
