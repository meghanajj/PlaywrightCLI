import { LoginPage } from './LoginPage.js';
import { EventPage } from './EventPage.js';
import { EventsPage } from './EventsPage.js';
import { AdminEventsPage } from './AdminEventsPage.js';
import { BookingsPage } from './BookingsPage.js';
import { BookingDetailPage } from './BookingDetailPage.js';

export class POManager {
  constructor(page) {
    this.page = page;
    this.loginPage = new LoginPage(page);
    this.eventPage = new EventPage(page);
    this.eventsPage = new EventsPage(page);
    this.adminEventsPage = new AdminEventsPage(page);
    this.bookingsPage = new BookingsPage(page);
    this.bookingDetailPage = new BookingDetailPage(page);
  }
  getLoginPage() { return this.loginPage; }
  getEventPage() { return this.eventPage; }
  getEventsPage() { return this.eventsPage; }
  getAdminEventsPage() { return this.adminEventsPage; }
  getBookingsPage() { return this.bookingsPage; }
  getBookingDetailPage() { return this.bookingDetailPage; }
}
